# Vessel Dashboard

A dark-themed Angular SPA for monitoring vessel emissions data. Browse a fleet of vessels and visualise their CO₂, SOₓ, NOₓ, PM, and CH₄ emissions over time with interactive charts.

## Features

- **Vessels page** — searchable, sortable, paginated grid of all vessels with status badges
- **Emissions page** — vessel selector and emission-type toggles driving a live Highcharts line chart
- Responsive layout with collapsible sidebar on mobile
- Data fetched directly from Azure Blob Storage (no backend required)

## Tech stack

Angular 21 · NgRx (Store, Effects, Entity) · Ag-Grid Community v35 · Highcharts 12 · PrimeIcons · Nx 22

## Getting started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```sh
npm install
```

### Run

```sh
npm start
```

The app is served at `http://localhost:4200`.

> Data is loaded directly from Azure Blob Storage endpoints. No local server or API key is needed.

### Build

```sh
npm run build
```

Production output is written to `dist/vessel-dashboard`.

### Test

```sh
npm test
```

## Data sources

| Resource | URL |
|----------|-----|
| Vessels | `https://frontendteamfiles.blob.core.windows.net/exercises/vessels.json` |
| Emissions | `https://frontendteamfiles.blob.core.windows.net/exercises/emissions.json` |




