import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
		data: { preload: true },
		loadChildren: () => import('./vehicle/vehicle.routing').then((r) => r.vehicleRoutes),
	},
	{
		path: 'archived',
		loadComponent: () =>
			import('./vehicle/views/vehicles-view/vehicles-view.component').then((m) => m.VehiclesViewComponent),
		title: 'Arhivirana vozila - Autofueled',
		data: { archived: true },
	},
	{
		path: 'vehicle/:vehicleId/add',
		loadChildren: () =>
			import('./selected-vehicle/selected-vehicle.routing').then((r) => r.createVehicleItemRoutes),
	},
	{
		path: 'vehicle/:vehicleId/edit',
		loadChildren: () =>
			import('./selected-vehicle/selected-vehicle.routing').then((r) => r.editVehicleItemRoutes),
	},
	{
		path: 'vehicle/:vehicleId',
		data: { preload: true },
		loadChildren: () => import('./selected-vehicle/selected-vehicle.routing').then((r) => r.selectedVehicleRoutes),
	},
	{
		path: 'petrol-station',
		loadChildren: () => import('./petrol-stations/petrol-stations.routing').then((r) => r.petrolStationRoutes),
	},
	{
		path: 'cost/type',
		loadChildren: () => import('./cost-type/cost-type.routing').then((r) => r.costTypeRoutes),
	},
	{
		path: 'routes',
		loadChildren: () => import('./routes/routes.routing').then((r) => r.routesRoutes),
	},
	{
		path: 'error',
		loadComponent: () => import('./page-not-found/page-not-found.component').then((m) => m.PageNotFoundComponent),
		title: 'Autofueled',
	},
	{ path: '**', redirectTo: 'error' },
];
