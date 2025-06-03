import { Routes } from '@angular/router';

export const vehicleRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		loadComponent: () => import('./views/vehicles-view/vehicles-view.component').then((m) => m.VehiclesViewComponent),
		title: 'Vozila - Autofueled',
		data: { cache: false, title: 'Vozila' },
	},
	{
		path: 'add',
		redirectTo: 'error',
	},
	{
		path: ':vehicleId/edit',
		redirectTo: 'error',
	},
	{
		path: ':vehicleId/analytics',
		redirectTo: 'error',
	},
];
