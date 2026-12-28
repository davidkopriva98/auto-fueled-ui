import { Routes } from '@angular/router';

export const selectedVehicleRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./view/selected-vehicle-view/selected-vehicle-view.component').then(
				(m) => m.SelectedVehicleViewComponent,
			),
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'fuel' },
			{
				path: 'fuel',
				data: { preload: true },
				loadChildren: () => import('../fuel/fuel.routing').then((r) => r.fuelRoutes),
			},
			{
				path: 'cost',
				loadChildren: () => import('../cost/cost.routing').then((r) => r.costRoutes),
			},
			{
				path: 'service',
				loadChildren: () => import('../service/service.routing').then((r) => r.serviceRoutes),
			},
			{
				path: 'analytics',
				loadComponent: () =>
					import('../vehicle/views/vehicle-analytics/vehicle-analytics.component').then(
						(c) => c.VehicleAnalyticsComponent,
					),
				title: 'Statistika vozila - Autofueled',
			},
			{
				path: 'map',
				loadChildren: () => import('../map/map.routing').then((r) => r.mapRoutes),
			},
			{
				path: 'chart',
				loadChildren: () => import('../reports/reports.routing').then((r) => r.reportsRoutes),
			},
			{
				path: 'tyre',
				loadChildren: () => import('../tyre/tyre.routing').then((r) => r.tyreRoutes),
			},
			{
				path: 'severity',
				loadComponent: () =>
					import('../severity/views/vehicle-severity-view/vehicle-severity-view.component').then(
						(m) => m.VehicleSeverityViewComponent,
					),
			},
		],
	},
];

export const createVehicleItemRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component').then(
				(m) => m.CreateEditToVehicleViewComponent,
			),
		children: [
			{
				path: 'fuel',
				loadChildren: () => import('../fuel/fuel.routing').then((r) => r.createFuelRoutes),
			},
			{
				path: 'cost',
				loadChildren: () => import('../cost/cost.routing').then((r) => r.createCostRoutes),
			},
			{
				path: 'service',
				loadChildren: () => import('../service/service.routing').then((r) => r.createServiceRoutes),
			},
			{
				path: 'tyre',
				loadChildren: () => import('../tyre/tyre.routing').then((r) => r.createTyresRoutes),
			},
		],
	},
];

export const editVehicleItemRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component').then(
				(m) => m.CreateEditToVehicleViewComponent,
			),
		children: [
			{
				path: 'fuel',
				loadChildren: () => import('../fuel/fuel.routing').then((r) => r.editFuelRoutes),
			},
			{
				path: 'cost',
				loadChildren: () => import('../cost/cost.routing').then((r) => r.editCostRoutes),
			},
			{
				path: 'service',
				loadChildren: () => import('../service/service.routing').then((r) => r.editServiceRoutes),
			},
			{
				path: 'tyre',
				loadChildren: () => import('../tyre/tyre.routing').then((r) => r.editTyresRoutes),
			},
		],
	},
];
