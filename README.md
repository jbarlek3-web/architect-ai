<p align="center"><img src="public/logo.svg" alt="Architect AI — Institutional Real Estate Intelligence" width="360" /></p>

# Architect AI

Land and multifamily underwriting desk with a live 3D district, Pennsylvania map diligence, and PASDA / FEMA / USGS / HUD / FRED feeds.

## 3D district

The explorer, residential, multifamily, and feasibility views render a Three.js district using CC0 [Poly Haven](https://polyhaven.com/) assets:

- Urban apartment and factory facade kits (real window, door, cornice, and base meshes)
- Elm Street house with brick massing, window frames, door, and roller-shutter garage
- Highland fourplex with fire escape
- Street dressing: hydrants, benches, lamps, cars, chain-link, construction props
- PBR ground, asphalt, brick, roof, and HDRI lighting

See `public/polyhaven/CREDIT.txt` for the asset list.

## Run

```bash
npm install
npm run dev
```

Open the app, then orbit the district from Explorer, click **1428 Elm Street** or **2844 Highland Ave**, or inspect the vacant lot at **1205 N. Central Ave**.

## Stack

React 19, TanStack Start, Three.js / React Three Fiber, Tailwind v4.
