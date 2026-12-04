# STONE / ROUTE — The Granite Export Decision Lab

An interactive Trade Analytics export business simulator for India's **worked and polished granite industry (HS 680293)**, combining ITC Trade Map (2025) & MacMap evidence with live market scoring, FOB Chennai unit economics, stress testing, and Monte Carlo simulation.

## Key Capabilities

1. **Product Intelligence (Step 1):** Interactive HS Chapter 68 → Heading 6802 → Subheading 680293 hierarchy, Simply Cut (`680223`) vs. Worked Granite (`680293`) comparison, and a 7-stage interactive value chain explorer.
2. **Competitive Edge (Step 2):** Dynamically calculated Revealed Comparative Advantage (RCA = `2.53`) with gauge and analytical bands, Top 5 Global Exporter chart, India vs. World unit-value benchmark (`$370.42/t` vs. `$541.82/t`), Export Similarity Index (ESI) across 8 HS 6802 subheadings (`Italy 36.23`, `Brazil 24.19`, `China 20.96`), and 2016–2025 interactive export trends.
3. **Market Discovery & Weighted Scorecard (Step 3):** Interactive Natural Earth world map (`d3-geo` + `world-atlas`) highlighting USA, Germany, Vietnam, Poland, and Morocco, bubble chart, data table, live auto-normalized criterion sliders, 5 strategy presets, 5×5 criteria heatmap, robustness analysis, and side-by-side market comparison.
4. **Export Capacity Planner (Step 4):** Monthly container vs. weekly production planning modes (without double-counting), visual container fill gauge, and bottom-up capacity vs. top-down market demand reconciliation.
5. **Financial Decision Simulator (Step 5):** Real-time FOB Chennai unit economics (default ₹2.04 Cr revenue, ₹1.56 Cr variable costs, ₹48 L contribution, ₹24 L profit, 11.76% margin, 240 t / 12 container break-even) with 7 interactive visualizations (waterfall, variable cost donut, break-even lines, sensitivity heatmap, monthly cumulative profit, unit margin bars, and container profitability calculator).
6. **Risk & Stress-Test Laboratory:** Pre-built Cost/Logistics Shock (`₹0` profit) and Price/Demand Shock (`-₹3.30 L` profit), 8 combinable risk sliders, dynamic mitigation playbook, and a seeded 1,000–5,000 iteration Monte Carlo simulator.
7. **Market Access & Logistics (Step 6):** Vietnam tariff parity (`12% MFN` vs `0% AIFTA` for India, China, Italy), duty savings estimator, 5 MacMap NTMs (`B190`, `B310`, `C900` prioritized), animated FOB Chennai → Cat Lai / Gdansk shipping corridor, and Poland backup option.
8. **Readiness & Executive Decision:** 12-item locally persisted readiness checklist, consolidated 12-KPI executive dashboard with transparent rule-based verdict, up to 3 saved scenarios, URL state sharing, CSV export, and print-ready HTML/PDF report generation.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages (Static, No Backend Required)

`vite.config.ts` sets `base: './'` so all built assets resolve properly on any `https://<username>.github.io/<repo>/` subpath.

### Option A: GitHub Actions (Recommended)

1. Push this project to a GitHub repository (e.g., `stone-route`).
2. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy STONE / ROUTE to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### Option B: Manual `dist/` Publish

Run `npm run build` and publish the `dist/` directory using `gh-pages` or by uploading `dist/` contents to your `gh-pages` branch.

## Data Sources & Methodology Disclosures

- **Actual Trade Data:** ITC Trade Map (2025 exports/imports, quantities, HS 6802 subheadings) and ITC MacMap (2025–26 tariffs & NTMs).
- **Assumptions:** Container payload, FOB unit costs (₹/t), FX rate (₹85/USD), annual fixed costs (₹24 lakh), transit days, and freight estimates are editable planning assumptions, not verified supplier or carrier quotes.
- **Note:** No backend, API key, or external tile server is required.
