# Gemini Memories

## Features Added

### Archived Vehicles View

- Configured a new route `/archived` (with `/achived` redirect fallback) in [app.routing.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/app.routing.ts) that loads the [VehiclesViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/views/vehicles-view/vehicles-view.component.ts) with `data: { archived: true }`.
- Leveraged Angular component input bindings (`withComponentInputBinding`) to set an `archived` input signal dynamically on the component.
- Used this `archived` signal in the component's `httpResource` to query the correct endpoint (`vehiclesApi.getAllArchivedVehiclesUrl` vs `vehiclesApi.getAllVehiclesUrl`).
- Updated the navbar configuration in [vehicles-view.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/views/vehicles-view/vehicles-view.component.html) and [af-navbar.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.html) to dynamically set headers/navigation items appropriate to the active vs archived state.
- Set absolute links in [vehicle-card.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/components/vehicle-card/vehicle-card.component.html) to allow correct routing to `/vehicle/:id` from the archived view.

### Vehicle Archiving and Activating Actions

- Added `archived?: boolean` property to the `Vehicle` interface in [vehicle.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/entities/vehicle.ts).
- Added the `patchVehicleArchived` method to [vehicle-rest-api.service.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/services/vehicle-rest-api.service.ts) to interface with the backend's `PATCH /api/vehicle/{id}/archived` endpoint.
- Updated backend CORS allowed methods in [SecurityConfig.java](file:///C:/Users/David-PC/Projects/auto-fueled-service/src/main/java/si/davidkopriva/autofueledservice/security/SecurityConfig.java) to allow the `PATCH` method.
- Updated [af-navbar.component.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.ts) to fetch the selected vehicle via a reactive `vehicleResource` and implemented `toggleArchive()` which executes the status patch, shows snackbar confirmation, and routes to `/` (for archive) or reloads the resource (for unarchive).
- Added dynamic "Arhiviraj vozilo" / "Aktiviraj vozilo" buttons inside the navbar menu of [af-navbar.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.html) when a vehicle is selected.
