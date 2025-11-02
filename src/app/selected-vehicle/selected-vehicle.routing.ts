import { Routes } from '@angular/router';
import { createFuelRoutes, editFuelRoutes, fuelRoutes } from '../fuel/fuel.routing';
import { AuthGuard } from '@auth0/auth0-angular';
import { reportsChildRoutes } from '../reports/reports.routing';
import { costRoutes, createCostRoute, editCostRoute } from '../cost/cost.routing';
import { createServiceRoute, editServiceRoute, serviceRoutes } from '../service/service.routing';
import { createTyresRoute, editTyresRoute, tyresChildRoutes } from '../tyre/tyre.routing';

export const selectedVehicleChildRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'fuel' },
	...fuelRoutes,
	...costRoutes,
	...serviceRoutes,
	{
		path: 'analytics',
		loadComponent: () =>
			import('../vehicle/views/vehicle-analytics/vehicle-analytics.component').then((c) => c.VehicleAnalyticsComponent),
		title: 'Statistika vozila - Autofueled',
		data: {
			cache: false,
			title: 'Statistika vozila',
		},
	},
	{
		path: 'map',
		loadChildren: () => import('../map/map.routing').then((r) => r.mapRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'chart',
		loadComponent: () =>
			import('../reports/charts-navigation/charts-navigation.component').then((m) => m.ChartsNavigationComponent),
		canActivate: [AuthGuard],
		title: 'Grafi - Autofueled',
		children: reportsChildRoutes,
	},
	{
		path: 'tyre',
		loadComponent: () =>
			import('../tyre/views/tyre-navigation-view/tyre-navigation-view.component').then((m) => m.TyreNavigationViewComponent),
		canActivate: [AuthGuard],
		title: 'Pnevmatike - Autofueled',
		children: tyresChildRoutes,
	},
	{
		path: 'severity',
		canActivate: [AuthGuard],
		loadComponent: () =>
			import('../severity/views/vehicle-severity-view/vehicle-severity-view.component').then(
				(m) => m.VehicleSeverityViewComponent,
			),
	},
];

export const createToVehicleRoutes: Routes = [...createFuelRoutes, createCostRoute, createServiceRoute, ...createTyresRoute];
export const editToVehicleRoutes: Routes = [...editFuelRoutes, editCostRoute, editServiceRoute, ...editTyresRoute];
