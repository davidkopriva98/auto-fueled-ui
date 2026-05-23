import { Routes } from '@angular/router';

import {
	createToVehicleRoutes,
	editToVehicleRoutes,
	selectedVehicleChildRoutes,
} from './selected-vehicle/selected-vehicle.routing';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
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
		path: 'vehicle/:vehicleId',
		loadComponent: () =>
			import('./selected-vehicle/view/selected-vehicle-view/selected-vehicle-view.component').then(
				(m) => m.SelectedVehicleViewComponent,
			),
		children: selectedVehicleChildRoutes,
	},
	{
		path: 'vehicle/:vehicleId/add',
		loadComponent: () =>
			import('./selected-vehicle/view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component').then(
				(m) => m.CreateEditToVehicleViewComponent,
			),
		children: createToVehicleRoutes,
	},
	{
		path: 'vehicle/:vehicleId/edit',
		loadComponent: () =>
			import('./selected-vehicle/view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component').then(
				(m) => m.CreateEditToVehicleViewComponent,
			),
		children: editToVehicleRoutes,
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
