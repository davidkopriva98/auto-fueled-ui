# FuelStats

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 15.1.1.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

---

## Deployment & Releases

### Automatic Releases (CalVer)
This project uses **Calendar Versioning (CalVer)** in the format `YYYY.M.MICRO`. Releases are automated via GitHub Actions and can be triggered manually:

1. Go to the **Actions** tab in GitHub.
2. Select the **CalVer Release and Docker Build** workflow.
3. Click **Run workflow**.
   - **auto**: Increments `MICRO` if in the same month, or resets to `1` for a new month.
   - **force_reset**: Forces the `MICRO` version back to `1` regardless of the date.

The workflow will:
- Update `version` in `package.json`.
- Create a GitHub Release with notes.
- Build and push a production Docker image to **GitHub Container Registry (GHCR)**.
- Prune old images, keeping only the **last 3 versions**.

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

| Secret Name | Description | Required Scopes |
| :--- | :--- | :--- |
| `GHCR_PRUNE_TOKEN` | Used by the prune action to delete old images. | `read:packages`, `delete:packages` |

*Note: The default `GITHUB_TOKEN` does not have permissions to delete packages, which is why this manual secret is required for the pruning step.*
