import { Routes } from '@angular/router';


import {
	createToVehicleRoutes,
	editToVehicleRoutes,
	selectedVehicleChildRoutes,
} from './selected-vehicle/selected-vehicle.routing';

import { AuthGuard } from '@auth0/auth0-angular';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
		loadChildren: () => import('./vehicle/vehicle.routing').then((r) => r.vehicleRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId',
		canActivateChild: [AuthGuard],
		loadComponent: () => import('./selected-vehicle/view/selected-vehicle-view/selected-vehicle-view.component').then(m => m.SelectedVehicleViewComponent),
		children: selectedVehicleChildRoutes,
	},
	{
		path: 'vehicle/:vehicleId/add',
		canActivateChild: [AuthGuard],
		loadComponent: () => import('./selected-vehicle/view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component').then(m => m.CreateEditToVehicleViewComponent),
		children: createToVehicleRoutes,
	},
	{
		path: 'vehicle/:vehicleId/edit',
		canActivateChild: [AuthGuard],
		loadComponent: () => import('./selected-vehicle/view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component').then(m => m.CreateEditToVehicleViewComponent),
		children: editToVehicleRoutes,
	},
	{
		path: 'vehicle/:vehicleId/tyre',
		loadChildren: () => import('./tyre/tyre.routing').then((r) => r.tyreRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'petrol-station',
		loadChildren: () => import('./petrol-stations/petrol-stations.routing').then((r) => r.petrolStationRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'cost/type',
		loadChildren: () => import('./cost-type/cost-type.routing').then((r) => r.costTypeRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'trip',
		loadChildren: () => import('./trips/trips.routing').then((r) => r.tripRoutes),
		canActivate: [AuthGuard],
	},
	{ path: 'error', loadComponent: () => import('./page-not-found/page-not-found.component').then(m => m.PageNotFoundComponent), title: 'Autofueled' },
	{ path: '**', redirectTo: 'error' },
];
