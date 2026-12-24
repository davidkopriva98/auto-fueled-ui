# Gemini Memories

## Features Added

### Archived Vehicles View

- Configured a new route `/archived` (with `/achived` redirect fallback) in [app.routing.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/app.routing.ts) that loads the [VehiclesViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/views/vehicles-view/vehicles-view.component.ts) with `data: { archived: true }`.
- Leveraged Angular component input bindings (`withComponentInputBinding`) to set an `archived` input signal dynamically on the component.
- Configured the backend's `/api/vehicle` endpoint in [VehicleController.java](file:///C:/Users/David-PC/Projects/auto-fueled-service/src/main/java/si/davidkopriva/autofueledservice/vehicles/VehicleController.java) to return all vehicles regardless of their archived status.
- Introduced a global [VehiclesStateService](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/services/vehicles-state.service.ts) that fetches all vehicles and exposes computed signals (`activeVehicles` and `archivedVehicles`).
- Updated dialog handling in [af-navbar.component.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.ts) to refresh the global vehicle list when a vehicle is created or edited.
- Refactored [QuicklyLinkVehicleComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/routes/dialogs/quickly-link-vehicle/quickly-link-vehicle.component.ts) to use `VehiclesStateService` to show active vehicles instead of calling the basic vehicle list API.
- Configured [AfNavbarComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.ts) to show a light gray, faded "*Arhivirano vozilo*" status label next to the vehicle title when the selected vehicle is archived.
- Used this `archived` signal in [VehiclesViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/views/vehicles-view/vehicles-view.component.ts) to select and filter the appropriate list on the client side.
- Updated the navbar configuration in [vehicles-view.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/views/vehicles-view/vehicles-view.component.html) and [af-navbar.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.html) to dynamically set headers/navigation items appropriate to the active vs archived state.
- Set absolute links in [vehicle-card.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/components/vehicle-card/vehicle-card.component.html) to allow correct routing to `/vehicle/:id` from the archived view.

### Vehicle Archiving and Activating Actions

- Added `archived?: boolean` property to the `Vehicle` interface in [vehicle.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/entities/vehicle.ts).
- Added the `patchVehicleArchived` method to [vehicle-rest-api.service.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/services/vehicle-rest-api.service.ts) to interface with the backend's `PATCH /api/vehicle/{id}/archived` endpoint.
- Updated backend CORS allowed methods in [SecurityConfig.java](file:///C:/Users/David-PC/Projects/auto-fueled-service/src/main/java/si/davidkopriva/autofueledservice/security/SecurityConfig.java) to allow the `PATCH` method.
- Updated [af-navbar.component.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.ts) to fetch the selected vehicle via a reactive `vehicleResource` and implemented `toggleArchive()` which executes the status patch, shows snackbar confirmation, and routes to `/` (for archive) or reloads the resource (for unarchive).
- Added dynamic "Arhiviraj vozilo" / "Aktiviraj vozilo" buttons inside the navbar menu of [af-navbar.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.html) when a vehicle is selected.

### Read-Only Mode for Archived Vehicles

- Introduced [SelectedVehicleService](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/selected-vehicle/services/selected-vehicle.service.ts) (`providedIn: 'root'`) to share the selected vehicle (`vehicle`) and its archived status (`isArchived`) reactively across the application (including [AfSidenavComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-sidenav/af-sidenav.component.ts)).
- Synchronized the current `vehicleId` in [SelectedVehicleViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/selected-vehicle/view/selected-vehicle-view/selected-vehicle-view.component.ts) and reset it to `null` when the view is destroyed.
- Used `selectedVehicleService.isArchived()` to hide the floating "Add" action buttons on Fuel logs, Cost & Service logs, Tyres, Tyre changes, and Severity settings views.
- Used `selectedVehicleService.isArchived()` to disable edit, delete, and archive buttons on individual details views (e.g. Refuelings, Costs) and card actions (e.g. Tyre cards, Tyre change cards, and Severity colour cards).
- Configured [FileCardComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/files/components/file-card/file-card.component.ts) to accept a `disableDelete` input signal, hiding the delete button if the vehicle is archived.

### HTTP Request Timeout & Saving spinner fixes

- Configured a global functional HTTP request timeout interceptor (`HttpInterceptorFn`) at [timeout.interceptor.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/interceptors/timeout.interceptor.ts).
- Read timeout config `httpTimeoutMs: 15000` (15 seconds) from [environment.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/environments/environment.ts) and [environment.development.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/environments/environment.development.ts).
- Registered `timeoutInterceptor` in [app.config.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/app.config.ts) inside `provideHttpClient` using `withInterceptors([timeoutInterceptor])`.
- Added error handling state resets to [AddConsumptionViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/fuel/views/add-consumption-view/add-consumption-view.component.ts), [AddVehicleStopComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/fuel/manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component.ts), [AddCostComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/cost/manage-cost/add-cost/add-cost.component.ts), and [EditCostComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/cost/manage-cost/edit-cost/edit-cost.component.ts) to reset saving/loading indicators when network errors or timeouts occur.
- Created a reusable [AfLoadingOverlayComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/components/af-loading-overlay/af-loading-overlay.component.ts) with absolute positioning and glassmorphism backdrop-blur effect.
- Integrated `app-af-loading-overlay` into the forms of `AddConsumptionViewComponent`, `ManageVehicleStopComponent` (and subclasses `AddVehicleStopComponent` / `EditVehicleStopComponent`), `ManageCostComponent` (and subclasses `AddCostComponent` / `EditCostComponent`), `EditKilometresViewComponent`, and `EditDrivingDataViewComponent`. This ensures the form contents remain visible and disabled under a blurred overlay while saving is in progress, preventing layout jumping and double-submissions.

### Success Feedback Snackbars

- Implemented success and failure snackbar notification feedback (in Slovenian language) across the codebase for various resource management operations.
- **Vehicles**: Added success snackbars to [CreateVehicleComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/dialogs/create-edit-vehicle/create-vehicle/create-vehicle.component.ts) and [EditVehicleComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/dialogs/create-edit-vehicle/edit-vehicle/edit-vehicle.component.ts).
- **Fuel & Consumption**: Added success snackbars to [AddConsumptionViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/fuel/views/add-consumption-view/add-consumption-view.component.ts), [AddVehicleStopComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/fuel/manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component.ts), and [EditVehicleStopComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/fuel/manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component.ts). Added success/error snackbars to deletion in [EditPartConsumptionBottomSheetComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/fuel/components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component.ts).
- **Petrol Stations**: Added success snackbars to [CreatePetrolStationComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/petrol-stations/dialogs/create-edit-petrol-station/create-petrol-station/create-petrol-station.component.ts) and [EditPetrolStationComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/petrol-stations/dialogs/create-edit-petrol-station/edit-petrol-station/edit-petrol-station.component.ts).
- **Cost Types**: Injected `MatSnackBar` in [CreateEditCostTypeDialogComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/cost-type/dialogs/create-edit-cost-type-dialog/create-edit-cost-type-dialog.component.ts) and implemented success/error snackbars in [CreateCostTypeDialogComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/cost-type/dialogs/create-edit-cost-type-dialog/create-cost-type-dialog/create-cost-type-dialog.component.ts) and [EditCostTypeDialogComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/cost-type/dialogs/create-edit-cost-type-dialog/edit-cost-type-dialog/edit-cost-type-dialog.component.ts). Added delete success/error snackbar feedback in [CostTypesViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/cost-type/views/cost-types-view/cost-types-view.component.ts).
- **Tyres**: Added success snackbars to [AddTyreComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/tyre/manage-tyre/add-tyre/add-tyre.component.ts), [EditTyreComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/tyre/manage-tyre/edit-tyre/edit-tyre.component.ts), and [AddTyreChangeComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/tyre/manage-tyre-change/add-tyre-change/add-tyre-change.component.ts).
- **Severities**: Added success/error snackbars to [ColourSeverityDialogComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/severity/dialogs/colour-severity-dialog/colour-severity-dialog.component.ts) and [QuickCreateSeverityDialogComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/severity/dialogs/quick-create-severity-dialog/quick-create-severity-dialog.component.ts).
- **Routes**: Added success/error snackbars to [AddRouteViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/routes/views/add-route-view/add-route-view.component.ts).

### PWA Icon Path Fixes

- Corrected the icon source paths in [manifest.webmanifest](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/public/manifest.webmanifest) to point to the `icons/` subdirectory where the maskable icons are stored, resolving 404 errors during PWA icon fetching on Android devices.

### GitHub Actions Release Pruning Fix

- Fixed the `vlaurin/action-ghcr-prune` workflow step in [release.yml](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/.github/workflows/release.yml) to correctly extract the repository name without the owner prefix as `CONTAINER_NAME` and pass it to the `container` input.
- Configured the prune step to use `${{ github.repository_owner }}` as the `user` input for more robust package management.

### Edit Driving Data Spinner Fix

- Fixed an endless loading spinner bug in [generic-edit.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/fuel/helpers/generic-edit.ts) by removing the `hasErrors()` signal check from the `dataLoading` computed signal. This prevents form validation errors (like negative numbers from the DB or mismatched kilometer sums) from prematurely unmounting the form and replacing it with a spinner overlay, allowing users to see and correct invalid values.

### Responsive Navigation Sidenav

- Created [AfSidenavService](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/services/af-sidenav.service.ts) managing reactive open/close state (`isOpen` / `isClose`) for both mobile/tablet overlay and desktop collapsible sidebar.
- Implemented [AfSidenavComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-sidenav/af-sidenav.component.ts) with Material 3 styling displaying global application navigation:
  - Vehicles (`/vehicle`)
  - Archived vehicles (`/archived`)
  - Petrol stations (`/petrol-station`)
  - Cost categories (`/cost/type`)
  - Saved routes (`/routes`)
  - Selected vehicle preview row (with thumbnail, minimized-mode layout, and `"Arhivirano vozilo"` indicator) plus contextual **"Uredi vozilo"** (`EditVehicleComponent`) and **"Arhiviraj vozilo" / "Aktiviraj vozilo"** actions
  - Quick action to open "Novo vozilo" dialog (`CreateVehicleComponent`)
  - Logout action (`environment.logoutUrl`)
  - Application frontend and backend version indicators
- Integrated `<mat-sidenav-container>` into [AppComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/app.component.html) and [app.component.scss](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/app.component.scss) supporting responsive `mode="side"` on desktop and `mode="over"` with backdrop sync (`(closed)="deviceSize.isMaxMedium() && sidenavService.close()"`) on mobile/tablet devices.
- Replaced the legacy GIF Christmas fairy lights with canvas-based seasonal winter holiday decorations in [src/app/shared/holiday/](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/holiday/):
  - [holiday-season.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/holiday/holiday-season.ts): `isTwinkleLightsActive` (Dec 1 – Jan 6) and `isSnowActive` (Dec 1 – end of Feb, leap-year safe), re-evaluated on `visibilitychange`.
  - [ChristmasLightsComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/holiday/christmas-lights/christmas-lights.component.ts): 30px-tall HiDPI canvas festoon wire with twinkling 4-color bulbs, light/dark theme awareness, `prefers-reduced-motion` static fallback, and out-of-zone RAF loop.
  - [HolidayBottomSnowComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/holiday/holiday-bottom-snow/holiday-bottom-snow.component.ts) & [SnowSimulationState](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/shared/holiday/snow-simulation-state.ts): Zero-allocation `Float32Array` snowfall and uneven melting snowdrift simulation layered behind main content cards in [AppComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/app.component.html).
- Updated [AfNavbarComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.html) to hide on PC (`!isMaxMedium()`), show a hamburger menu button on mobile/tablet non-form views to toggle the sidenav drawer, display the selected vehicle as a subtitle under the page title on create/edit views, and removed legacy menu code and debug effects.



