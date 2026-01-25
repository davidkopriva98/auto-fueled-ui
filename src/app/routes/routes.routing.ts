import { Routes } from '@angular/router';

export const routesRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		loadComponent: () => import('./views/routes-view/routes-view.component').then((m) => m.RoutesViewComponent),
		title: 'Shranjene poti - Autofueled',
	},
	{
		path: 'add',
		loadComponent: () =>
			import('../selected-vehicle/view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component').then(
				(m) => m.CreateEditToVehicleViewComponent,
			),
		children: [
			{
				path: '',
				pathMatch: 'full',
				loadComponent: () =>
					import('./views/add-route-view/add-route-view.component').then((m) => m.AddRouteViewComponent),
			},
		],
		title: 'Dodajanje nove shranjene vožnje - Autofueled',
	},
];
