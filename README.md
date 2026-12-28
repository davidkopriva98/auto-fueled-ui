# Auto Fueled UI (FuelStats)

A comprehensive web application for tracking vehicle fuel consumption, costs, and maintenance. Built with **Angular 21**, **Angular Material**, and **OpenLayers**.

## 🚀 Features

- **Fuel Tracking**: Record fuel stops and monitor consumption statistics.
- **Cost Management**: Track all vehicle-related expenses (repairs, insurance, etc.).
- **Interactive Maps**: Locate and manage petrol stations using OpenLayers.
- **Vehicle Management**: Manage multiple vehicles with detailed profiles.
- **Reports & Analytics**: Visualize your data through interactive charts and reports.
- **PWA Support**: Install the application on your mobile device for offline access.
- **Maintenance Tracking**: Keep track of tyre changes and other service intervals.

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
- `npm run test`: Run unit tests via Vitest.

---

## Deployment & Releases

### Automatic Releases (CalVer)

This project uses **Calendar Versioning (CalVer)** in the format `YYYY.M.MICRO`. Releases are automated via GitHub Actions.

#### How to release:

Merging a PR into `development` automatically rebases `development` into `master` via the **Rebase Development to Master** workflow.

When you are ready to cut a release:

1. Go to the **Actions** tab in GitHub.
2. Select the **CalVer Release and Docker Build** workflow.
3. Click **Run workflow**.

This will:

- Calculate and bump `version` in `package.json` (CalVer) and sync `master` back to `development`.
- Build and push a production Docker image to **GitHub Container Registry (GHCR)**.
- Create a GitHub Release with notes (includes PR titles) after the Docker image succeeds.
- Prune old GHCR images.

---

### Pulling from Private GHCR

Since the repository is private, you must authenticate your local Docker environment to pull images.

#### 1. Generate a Personal Access Token (PAT)

- Go to **GitHub Settings > Developer settings > Personal access tokens (classic)**.
- Generate a new token with the `read:packages` scope.

#### 2. Authenticate Docker

Run the following command on your server/machine:

```bash
echo YOUR_PAT_TOKEN | docker login ghcr.io -u YOUR_GITHUB_USERNAME --password-stdin
```

#### 3. Docker Compose

Use the provided `docker-compose.example.yml` as a template. Once logged in, simply run:

```bash
docker compose pull
docker compose up -d
```

---

### Required GitHub Secrets

To ensure the release workflow functions correctly, the following **Repository Secret** must be added (**Settings > Secrets and variables > Actions**):

| Secret Name        | Description                                    | Required Scopes                    |
| :----------------- | :--------------------------------------------- | :--------------------------------- |
| `GHCR_PRUNE_TOKEN` | Used by the prune action to delete old images. | `read:packages`, `delete:packages` |

_Note: The default `GITHUB_TOKEN` does not have permissions to delete packages, which is why this manual secret is required for the pruning step._
