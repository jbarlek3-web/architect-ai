import type { DataSourceHit, PaReport } from '@/app/types'
import { queryHudFhfa } from '@/lib/hud-fhfa.server'
import { loadMacroTape, queryFemaMsc, queryUsgsSite } from '@/lib/desk-feeds.server'

const PASDA = 'https://mapservices.pasda.psu.edu/server/rest/services/pasda'
const PARCELS = 'https://apps.pasda.psu.edu/arcgis/rest/services/PA_Parcels/MapServer/1'
const CENSUS = 'https://geocoding.geo.census.gov/geocoder/locations/onelineaddress'
const SODA_INCOME = 'https://data.pa.gov/resource/6npu-erdk.json'
const SODA_POP = 'https://data.pa.gov/resource/hv5f-e4e3.json'

type Attrs = Record<string, unknown>

function str(v: unknown): string | null {
  if (v === null || v === undefined) return null
  const s = String(v).trim()
  return s === '' || s === 'null' ? null : s
}

function num(v: unknown): number | null {
  if (typeof v === 'number' && Number.isFinite(v)) return v
  if (typeof v === 'string' && v.trim() !== '') {
    const n = Number(v)
    return Number.isFinite(n) ? n : null
  }
  return null
}

function pick(attrs: Attrs | undefined, keys: string[]): string | null {
  if (!attrs) return null
  for (const key of keys) {
    const hit = str(attrs[key])
    if (hit) return hit
  }
  return null
}

function areaSqFt(rings: number[][][] | undefined): number | null {
  if (!rings?.length) return null
  let area = 0
  for (const ring of rings) {
    for (let i = 0; i < ring.length - 1; i++) {
      area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]
    }
  }
  const m2 = Math.abs(area) / 2
  if (m2 < 1) return null
  return Math.round(m2 * 10.76391041671)
}

async function getJson(url: string, timeoutMs = 14000): Promise<unknown> {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: ctrl.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(t)
  }
}

function pointParams(lng: number, lat: number, extra: Record<string, string> = {}): string {
  const geometry = JSON.stringify({ x: lng, y: lat, spatialReference: { wkid: 4326 } })
  const p = new URLSearchParams({
    f: 'json',
    geometry,
    geometryType: 'esriGeometryPoint',
    inSR: '4326',
    spatialRel: 'esriSpatialRelIntersects',
    returnGeometry: extra.returnGeometry ?? 'false',
    outFields: extra.outFields ?? '*',
    resultRecordCount: extra.resultRecordCount ?? '8',
    ...extra,
  })
  return p.toString()
}

async function queryLayer(
  url: string,
  lng: number,
  lat: number,
  extra: Record<string, string> = {},
  timeoutMs = 12000,
): Promise<{ features: Array<{ attributes: Attrs; geometry?: { rings?: number[][][] } }>; error?: string }> {
  try {
    const json = (await getJson(`${url}/query?${pointParams(lng, lat, extra)}`, timeoutMs)) as {
      features?: Array<{ attributes: Attrs; geometry?: { rings?: number[][][] } }>
      error?: { message?: string }
    }
    if (json.error?.message) return { features: [], error: json.error.message }
    return { features: json.features ?? [] }
  } catch (error) {
    return { features: [], error: error instanceof Error ? error.message : 'query_failed' }
  }
}

function source(
  id: string,
  label: string,
  url: string,
  features: number,
  error?: string,
): DataSourceHit {
  if (error) return { id, label, url, status: 'error', note: error }
  if (features === 0) return { id, label, url, status: 'empty', note: 'No feature at this point' }
  return { id, label, url, status: 'ok', note: `${features} feature${features === 1 ? '' : 's'}` }
}

export async function underwritePa(input: {
  address?: string
  lat?: number
  lng?: number
}): Promise<PaReport> {
  let lat = input.lat
  let lng = input.lng
  let matchedAddress = input.address?.trim() || ''
  const query = matchedAddress || `${lat},${lng}`

  if (lat === undefined || lng === undefined) {
    if (!matchedAddress) throw new Error('Provide a Pennsylvania address')
    const geoUrl = `${CENSUS}?${new URLSearchParams({
      address: matchedAddress,
      benchmark: 'Public_AR_Current',
      format: 'json',
    }).toString()}`
    const geo = (await getJson(geoUrl)) as {
      result?: {
        addressMatches?: Array<{
          matchedAddress: string
          coordinates: { x: number; y: number }
          addressComponents?: { state?: string }
        }>
      }
    }
    const match = geo.result?.addressMatches?.[0]
    if (!match) throw new Error('Address not found. Try a full PA street address with city and ZIP.')
    const state = match.addressComponents?.state?.toUpperCase()
    if (state && state !== 'PA' && state !== 'PENNSYLVANIA') {
      throw new Error(`PASDA coverage is Pennsylvania only (matched ${match.matchedAddress}).`)
    }
    lng = match.coordinates.x
    lat = match.coordinates.y
    matchedAddress = match.matchedAddress
  }

  if (lat === undefined || lng === undefined) throw new Error('Missing coordinates')

  const nriFields = [
    'NRI_ID',
    'COUNTY',
    'TRACT',
    'TRACTFIPS',
    'POPULATION',
    'BUILDVALUE',
    'RISK_SCORE',
    'RISK_RATNG',
    'EAL_VALT',
    'EAL_RATNG',
    'SOVI_SCORE',
    'SOVI_RATNG',
    'RESL_SCORE',
    'RESL_RATNG',
    'RFLD_RISKR',
    'LNDS_RISKR',
    'WFIR_RISKR',
    'TRND_RISKR',
    'SWND_RISKR',
    'HWAV_RISKR',
    'ERQK_RISKR',
  ].join(',')

  const nearby = { distance: '150', units: 'esriSRUnit_Meter', returnGeometry: 'false' }

  const [
    parcelQ,
    floodQ,
    soilQ,
    wetQ,
    muniQ,
    schoolQ,
    mineQ,
    wellQ,
    tankQ,
    oilQ,
    ejQ,
    ms4Q,
    nriQ,
    urbanQ,
    phillyDorQ,
    historicQ,
  ] = await Promise.all([
    queryLayer(
      PARCELS,
      lng,
      lat,
      { returnGeometry: 'true', outSR: '3857', outFields: 'PIN,Source,Date,Shape_Area' },
      8000,
    ),
    queryLayer(`${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`, lng, lat, {
      outFields: 'FLD_ZONE,ZONE_SUBTY,SFHA_TF,STATIC_BFE',
    }),
    queryLayer(`${PASDA}/Soils_PA/MapServer/0`, lng, lat, { outFields: 'MUSYM,MUKEY,AREASYMBOL' }),
    queryLayer(`${PASDA}/NWI2009/MapServer/4`, lng, lat, { outFields: 'ATTRIBUTE,WETLAND_TY,ACRES' }),
    queryLayer(`${PASDA}/PennDOT/MapServer/10`, lng, lat, {
      outFields: 'COUNTY_NAM,MUNICIPAL1,CLASS_OF_M,GEOID',
    }),
    queryLayer(`${PASDA}/PennDOT/MapServer/11`, lng, lat, { outFields: 'SCHOOL_NAM,SCHOOL_DIS,CTY_NAME,IU_NAME' }),
    queryLayer(`${PASDA}/DEP2/MapServer/1`, lng, lat, { outFields: '*' }),
    queryLayer(`${PASDA}/DEP2/MapServer/10`, lng, lat, nearby),
    queryLayer(`${PASDA}/DEP2/MapServer/20`, lng, lat, nearby),
    queryLayer(`${PASDA}/PADEP_HistoricOilGasWells/MapServer/0`, lng, lat, nearby),
    queryLayer(`${PASDA}/DEP2/MapServer/19`, lng, lat, { outFields: '*' }),
    queryLayer(`${PASDA}/DEP2/MapServer/12`, lng, lat, { outFields: '*' }),
    queryLayer(`${PASDA}/FEMA_NationalRiskIndex/MapServer/0`, lng, lat, { outFields: nriFields }),
    queryLayer(`${PASDA}/PennDOT/MapServer/14`, lng, lat, { outFields: '*' }),
    queryLayer(`${PASDA}/CityPhilly/MapServer/14`, lng, lat, { outFields: '*' }),
    queryLayer(`${PASDA}/CityPhilly/MapServer/21`, lng, lat, { outFields: '*' }),
  ])

  const parcelFeat = parcelQ.features[0]
  const lotSf = areaSqFt(parcelFeat?.geometry?.rings)
  const muni = muniQ.features[0]?.attributes
  const countyName = pick(muni, ['COUNTY_NAM', 'COUNTY'])
  const school = schoolQ.features[0]?.attributes
  const floodHits = floodQ.features.map((f) => f.attributes)
  const sfha = floodHits.find((a) => str(a.SFHA_TF) === 'T') ?? floodHits[0]
  const nri = nriQ.features[0]?.attributes
  const philly = phillyDorQ.features[0]?.attributes
  const wet = wetQ.features[0]?.attributes
  const soil = soilQ.features[0]?.attributes
  const tractRaw = pick(nri, ['TRACTFIPS', 'TRACT', 'NRI_ID'])
  const tractDigits = (tractRaw ?? '').replace(/\D/g, '')
  const tract = tractDigits.length >= 11 ? tractDigits.slice(-11) : tractRaw

  const hudP = queryHudFhfa(lng, lat, tract, countyName)
  const countyFips = tractDigits.length >= 11 ? tractDigits.slice(0, 5) : tractDigits.length === 5 ? tractDigits : null
  const femaP = queryFemaMsc(lng, lat, matchedAddress, {
    countyName,
    municipality: pick(muni, ['MUNICIPAL1']),
    countyFips,
  })
  const usgsP = queryUsgsSite(lng, lat)
  const macroP = loadMacroTape()

  let income: Attrs | undefined
  let pop: Attrs | undefined
  let incomeErr: string | undefined
  let popErr: string | undefined
  if (countyName) {
    const county = countyName.replace(/ County$/i, '').replace(/[^A-Za-z\s-]/g, '')
    try {
      const rows = (await getJson(
        `${SODA_INCOME}?${new URLSearchParams({
          $where: `upper(county) like '%${county.toUpperCase()}%'`,
          $order: 'year DESC',
          $limit: '1',
        }).toString()}`,
      )) as Attrs[]
      income = rows[0]
    } catch (error) {
      incomeErr = error instanceof Error ? error.message : 'soda_income_failed'
    }
    try {
      const rows = (await getJson(
        `${SODA_POP}?${new URLSearchParams({
          $where: `upper(county_name)='${county.toUpperCase()}'`,
          $order: 'as_of_date DESC',
          $limit: '1',
        }).toString()}`,
      )) as Attrs[]
      pop = rows[0]
    } catch (error) {
      popErr = error instanceof Error ? error.message : 'soda_pop_failed'
    }
  }

  const popCount = num(income?.population)
  const below = num(income?.pop_belowpoverty)
  const povertyRate = popCount && below !== null ? (below / popCount) * 100 : null

  const flags: string[] = []
  const sfhaFlag = str(sfha?.SFHA_TF) === 'T'
  if (wetQ.features.length) flags.push(`NWI wetland on parcel (${pick(wet, ['WETLAND_TY', 'ATTRIBUTE']) ?? 'present'})`)
  if (mineQ.features.length) flags.push('DEP digitized underground mined area')
  if (wellQ.features.length) flags.push(`${wellQ.features.length} conservation well(s) within 150 m`)
  if (tankQ.features.length) flags.push(`${tankQ.features.length} inactive storage tank(s) within 150 m`)
  if (oilQ.features.length) flags.push(`${oilQ.features.length} historic oil/gas well(s) within 150 m`)
  if (ejQ.features.length) flags.push('DEP Environmental Justice area (2015)')
  if (ms4Q.features.length) flags.push('MS4 stormwater municipality — parcel-based stormwater likely')
  if (historicQ.features.length) flags.push('Philadelphia National Register historic site')

  const { housing, sources: hudSources } = await hudP
  const { msc, sources: femaSources } = await femaP
  const { usgs, sources: usgsSources } = await usgsP
  const macro = await macroP
  const pasdaZone = pick(sfha, ['FLD_ZONE'])
  const pasdaSfha = sfhaFlag
  const zone = msc.zone ?? pasdaZone
  const subtype = msc.subtype ?? pick(sfha, ['ZONE_SUBTY'])
  const inSfha = msc.zone != null ? msc.sfha : pasdaSfha
  const bfe =
    msc.staticBfe ??
    (() => {
      const v = num(sfha?.STATIC_BFE)
      return v !== null && v > -100 ? v : null
    })()
  if (housing.qct2026) flags.push(`HUD 2026 Qualified Census Tract${housing.qctName ? ` (${housing.qctName})` : ''} — LIHTC 30% eligible-basis boost`)
  if (housing.dda2026) flags.push(`HUD 2026 Difficult Development Area${housing.ddaName ? ` · ${housing.ddaName}` : ''} — LIHTC 30% eligible-basis boost`)
  if (housing.opportunityZone) flags.push('Qualified Opportunity Zone (HUD GIS)')
  if (housing.laiHtPct != null && housing.laiHtPct >= 45) {
    flags.push(`HUD LAI housing+transport ${housing.laiHtPct.toFixed(0)}% of income for a typical household (45% is the affordability screen)`)
  }
  if (msc.sfha) flags.push(`Official NFHL SFHA zone ${msc.zone ?? ''}`.trim())
  else if (pasdaSfha) flags.push(`PASDA FEMA SFHA flood zone ${pasdaZone ?? ''}`.trim())
  if (msc.floodway) flags.push('FEMA floodway on NFHL (official)')
  if (msc.lomaCase) flags.push(`LOMA on file (${msc.lomaCase})`)
  if (msc.lomrCase) flags.push(`LOMR on file (${msc.lomrCase})`)
  if (msc.nfipParticipating === false) flags.push('Community not participating in NFIP')
  if (msc.penetrationSfha != null && msc.sfha && msc.penetrationSfha < 40) {
    flags.push(`County NFIP take-up in SFHA only ${msc.penetrationSfha.toFixed(0)}% — insurance availability/cost`)
  }
  const recentDisaster = msc.disasters.find((d) => (d.fy ?? 0) >= new Date().getFullYear() - 5)
  if (recentDisaster) flags.push(`FEMA ${recentDisaster.type ?? 'disaster'}: ${recentDisaster.title} (${recentDisaster.date?.slice(0, 4) ?? recentDisaster.fy})`)
  if (usgs.nlcdCode === 90 || usgs.nlcdCode === 95) flags.push(`NLCD ${usgs.nlcdClass ?? 'wetland'} at pin`)
  if (usgs.nlcdCode === 11) flags.push('NLCD open water at pin')

  const sources: DataSourceHit[] = [
    source('parcels', 'PASDA Pennsylvania Parcels', PARCELS, parcelQ.features.length, parcelQ.error),
    source(
      'flood',
      'PASDA FEMA National Flood Hazard Layer (PA)',
      `${PASDA}/FEMA_NationalFloodHazardLayer_PA/MapServer/0`,
      floodQ.features.length,
      floodQ.error,
    ),
    source('soils', 'PASDA gSSURGO soils', `${PASDA}/Soils_PA/MapServer/0`, soilQ.features.length, soilQ.error),
    source('nwi', 'PASDA National Wetlands Inventory (PA)', `${PASDA}/NWI2009/MapServer/4`, wetQ.features.length, wetQ.error),
    source('muni', 'PASDA / PennDOT municipalities', `${PASDA}/PennDOT/MapServer/10`, muniQ.features.length, muniQ.error),
    source('schools', 'PASDA / PennDOT school districts', `${PASDA}/PennDOT/MapServer/11`, schoolQ.features.length, schoolQ.error),
    source('mines', 'PASDA DEP digitized mined areas', `${PASDA}/DEP2/MapServer/1`, mineQ.features.length, mineQ.error),
    source('wells', 'PASDA DEP conservation wells', `${PASDA}/DEP2/MapServer/10`, wellQ.features.length, wellQ.error),
    source('tanks', 'PASDA DEP inactive storage tanks', `${PASDA}/DEP2/MapServer/20`, tankQ.features.length, tankQ.error),
    source(
      'oilgas',
      'PASDA DEP historic oil & gas wells',
      `${PASDA}/PADEP_HistoricOilGasWells/MapServer/0`,
      oilQ.features.length,
      oilQ.error,
    ),
    source('ej', 'PASDA DEP Environmental Justice 2015', `${PASDA}/DEP2/MapServer/19`, ejQ.features.length, ejQ.error),
    source('ms4', 'PASDA DEP MS4 municipalities', `${PASDA}/DEP2/MapServer/12`, ms4Q.features.length, ms4Q.error),
    source('nri', 'PASDA FEMA National Risk Index', `${PASDA}/FEMA_NationalRiskIndex/MapServer/0`, nriQ.features.length, nriQ.error),
    source('urban', 'PASDA / PennDOT urban areas', `${PASDA}/PennDOT/MapServer/14`, urbanQ.features.length, urbanQ.error),
    source('philly-dor', 'PASDA Philadelphia DOR parcels', `${PASDA}/CityPhilly/MapServer/14`, phillyDorQ.features.length, phillyDorQ.error),
    source(
      'income',
      'data.pa.gov ACS income & poverty (county)',
      SODA_INCOME,
      income ? 1 : 0,
      incomeErr,
    ),
    source('population', 'data.pa.gov Census population estimates (county)', SODA_POP, pop ? 1 : 0, popErr),
    ...hudSources,
    ...femaSources,
    ...usgsSources,
    ...macro.sources,
  ]

  return {
    query,
    matchedAddress,
    lat,
    lng,
    parcel: {
      pin: pick(parcelFeat?.attributes, ['PIN']) ?? pick(philly, ['PIN', 'PARCEL', 'PARCEL_ID', 'MAPREG']),
      source: pick(parcelFeat?.attributes, ['Source']),
      date: pick(parcelFeat?.attributes, ['Date']),
      lotSf,
      lotAcres: lotSf ? Math.round((lotSf / 43560) * 1000) / 1000 : null,
      owner: pick(philly, ['OWNER1', 'OWNER', 'OWN1', 'NAM1']),
      situs: pick(philly, ['ADDR_SOURCE', 'ADDRESS', 'SITE_ADDR', 'PROP_ADDR', 'LOCATION']),
    },
    jurisdiction: {
      county: countyName,
      municipality: pick(muni, ['MUNICIPAL1']),
      class: pick(muni, ['CLASS_OF_M']),
      schoolDistrict: pick(school, ['SCHOOL_NAM', 'SCHOOL_DIS']),
      urban: urbanQ.features.length > 0,
    },
    flood: {
      zone,
      subtype,
      sfha: inSfha,
      bfe,
      floodway: msc.floodway,
      firmPanel: msc.firmPanel,
      firmEffective: msc.firmEffective,
      mscHref: msc.mscSearchHref,
    },
    soils: {
      musym: pick(soil, ['MUSYM']),
      mukey: pick(soil, ['MUKEY']),
      areasymbol: pick(soil, ['AREASYMBOL']),
    },
    wetlands: {
      present: wetQ.features.length > 0,
      type: pick(wet, ['WETLAND_TY']),
      code: pick(wet, ['ATTRIBUTE']),
      acres: num(wet?.ACRES),
    },
    mining: {
      underground: mineQ.features.length > 0,
      wellsNearby: wellQ.features.length,
      tanksNearby: tankQ.features.length,
      oilGasNearby: oilQ.features.length,
    },
    environment: {
      ejArea: ejQ.features.length > 0,
      ms4: ms4Q.features.length > 0,
      historic: historicQ.features.length > 0,
    },
    risk: {
      tract: pick(nri, ['TRACT', 'TRACTFIPS']),
      score: num(nri?.RISK_SCORE),
      rating: pick(nri, ['RISK_RATNG']),
      eal: num(nri?.EAL_VALT),
      sovi: pick(nri, ['SOVI_RATNG']),
      resilience: pick(nri, ['RESL_RATNG']),
      riverineFlood: pick(nri, ['RFLD_RISKR']),
      landslide: pick(nri, ['LNDS_RISKR']),
      wildfire: pick(nri, ['WFIR_RISKR']),
      buildingValue: num(nri?.BUILDVALUE),
      population: num(nri?.POPULATION),
    },
    market: {
      medianHouseholdIncome: num(income?.median_household_income),
      perCapitaIncome: num(income?.per_capita_income),
      povertyRate,
      countyPopulation: num(pop?.population) ?? popCount,
      year: pick(income, ['year']) ?? pick(pop, ['as_of_date', 'date_description']),
    },
    housing,
    femaMsc: msc,
    usgs,
    macro,
    sources,
    flags,
  }
}
