import { Routes } from '@angular/router';

export const tripRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		loadComponent: () => import('./views/trips-view/trips-view.component').then((m) => m.TripsViewComponent),
		title: 'Shranjene poti - Autofueled',
		data: { cache: false, title: 'Shranjene poti' },
	},
];
