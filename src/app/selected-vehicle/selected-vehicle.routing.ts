import { Routes } from '@angular/router';
import { createFuelRoutes, editFuelRoutes, fuelRoutesV2 } from '../fuel/fuel.routing';
import { AuthGuard } from '@auth0/auth0-angular';

export const selectedVehicleChildRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'fuel' },
	...fuelRoutesV2,
	{
		path: 'analytics',
		loadComponent: () =>
			import('../vehicle/views/vehicle-analytics/vehicle-analytics.component').then((c) => c.VehicleAnalyticsComponent),
		title: 'Statistika vozila - Autofueled',
		data: {
			cache: true,
			title: 'Statistika vozila',
		},
	},
	{
		path: 'map',
		loadChildren: () => import('../map/map.routing').then((r) => r.mapRoutes),
		canActivate: [AuthGuard],
	},
];

export const createToVehicleRoutes: Routes = [...createFuelRoutes];
export const editToVehicleRoutes: Routes = [...editFuelRoutes];
