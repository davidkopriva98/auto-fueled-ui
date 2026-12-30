# AutoFueled UI

A responsive, **zoneless Angular 21** web application and **Progressive Web App (PWA)** for tracking vehicle fuel consumption, AI-scanned receipts, costs, maintenance, tyres, and routes. Built with **Angular Material 3**, **OpenLayers**, and **Chart.js**.

## 🚀 Features

- **Garage & Vehicle Lifecycle**: Manage multiple vehicles with `imgproxy`-optimized WebP photos, favourites, responsive collapsible Material 3 sidenav, and read-only archiving for retired vehicles.
- **Fuel Tracking & AI Receipt OCR**: Log full and partial refueling stops with custom colour-coded severity thresholds, or scan receipts via **Gemini AI OCR** with client-side `<canvas>` resizing to pre-fill forms automatically.
- **Vehicle Statistics & TCO Dashboard**: Filter KPIs, fuel records, TCO & petrol-station **Chart.js doughnut** charts, driving-condition/seasonal impact, mounted tyre mileage, and an interactive **Europe refueling choropleth map** across all time, last 12 months, or per year.
- **Interactive Maps & Saved Routes**: Lazy `@defer`-loaded **OpenLayers** maps with Nginx-cached OpenStreetMap tiles and **GraphHopper** saved routes featuring city/rural/motorway distance splits.
- **Trend Charts**: Zoomable consumption and fuel-price progression charts powered by **Chart.js**.
- **Costs, Service History & Tyres**: Categorized expenses with **MinIO/Silo S3** file attachments, tyre inventory & swap tracking, and a petrol station directory.
- **Performance & PWA**: Zoneless change detection, selective route preloading, non-blocking startup with inline app-shell splash screen, Lighthouse optimizations, and installable offline-capable **PWA** support.

## 🛠️ Development

### Prerequisites

- **Node.js**: v24 or later
- **Angular CLI**: v21 or later

### Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/davidkopriva98/auto-fueled-ui.git
   cd auto-fueled-ui
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Other Commands

- `npm run build`: Build the project for production.
- `npm run lint`: Run ESLint to check code quality.
- `npm run format`: Format the code using Prettier.
- `npm run test`: Run unit tests via Vitest (with Playwright browser runner).

### Runtime Endpoints

Production configuration in `src/environments/environment.ts` uses relative paths (`/api`, `/images/insecure/`, `/map-tiles/{z}/{x}/{y}.png`, `/logout`) so the same Docker image runs behind any reverse proxy without hardcoded domains.

---

## Deployment & Releases

### Automatic Releases (CalVer)

This project uses **Calendar Versioning (CalVer)** in the format `YYYY.M.MICRO`. Releases are automated via GitHub Actions.

#### How to release:

Merging a PR into `development` automatically rebases `development` into `master` via the **Rebase Development to Master** workflow.

When you are ready to cut a release:

1. Go to the **Actions** tab in GitHub.
2. Select the **CalVer Release and Docker Build** workflow.
3. Click **Run workflow** (optionally pass `custom_version` in `YYYY.M.MICRO` format to override the computed version).

This will:

- Calculate and bump `version` in `package.json` (CalVer) and sync `master` back to `development`.
- Build and push a production Docker image to **GitHub Container Registry (GHCR)**.
- Create a GitHub Release with notes (includes PR titles) after the Docker image succeeds.
- Prune old GHCR images.

---

### Pulling from GHCR

```bash
docker compose pull
docker compose up -d
```

Use the provided `docker-compose.example.yml` as a template. If pulling from a private package, authenticate first with a GitHub PAT having the `read:packages` scope (`docker login ghcr.io`).

---

### Required GitHub Secrets

| Secret Name        | Description                                    | Required Scopes                    |
| :----------------- | :--------------------------------------------- | :--------------------------------- |
| `GHCR_PRUNE_TOKEN` | Used by the prune action to delete old images. | `read:packages`, `delete:packages` |

_Note: The default `GITHUB_TOKEN` does not have permissions to delete packages, which is why this manual secret is required for the pruning step._

---

## 📄 License

Copyright (c) 2023-2026 David Koprivec. **All Rights Reserved.**

Published solely for portfolio review, demonstration, and evaluation purposes. See [`LICENSE`](LICENSE) for details.
