export type MapLayers = {
  imagery: boolean;
  topo: boolean;
  naip: boolean;
  terrain: boolean;
  parcels: boolean;
  zoning: boolean;
  hydro: boolean;
  soils: boolean;
  flood: boolean;
  roads: boolean;
  rails: boolean;
  municipalities: boolean;
};

export const DEFAULT_LAYERS: MapLayers = {
  imagery: true,
  topo: false,
  naip: false,
  terrain: true,
  parcels: true,
  zoning: true,
  hydro: true,
  soils: false,
  flood: true,
  roads: true,
  rails: true,
  municipalities: true,
};