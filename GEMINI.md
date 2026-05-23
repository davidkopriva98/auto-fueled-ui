# Gemini Memories

## Features Added

### Archived Vehicles View

- Configured a new route `/archived` (with `/achived` redirect fallback) in [app.routing.ts](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/app.routing.ts) that loads the [VehiclesViewComponent](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/views/vehicles-view/vehicles-view.component.ts) with `data: { archived: true }`.
- Leveraged Angular component input bindings (`withComponentInputBinding`) to set an `archived` input signal dynamically on the component.
- Used this `archived` signal in the component's `httpResource` to query the correct endpoint (`vehiclesApi.getAllArchivedVehiclesUrl` vs `vehiclesApi.getAllVehiclesUrl`).
- Updated the navbar configuration in [vehicles-view.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/views/vehicles-view/vehicles-view.component.html) and [af-navbar.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/components/af-navbar/af-navbar.component.html) to dynamically set headers/navigation items appropriate to the active vs archived state.
- Set absolute links in [vehicle-card.component.html](file:///C:/Users/David-PC/Projects/temp/auto-fueled-ui/src/app/vehicle/components/vehicle-card/vehicle-card.component.html) to allow correct routing to `/vehicle/:id` from the archived view.
