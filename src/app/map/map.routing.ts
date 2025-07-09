import { Routes } from '@angular/router';

export const mapRoutes: Routes = [
	{
		path: '',
		loadComponent: () => import('./views/all-stops-map/all-stops-map.component').then((m) => m.AllStopsMapComponent),
		title: 'Zemljevid točenj goriva - Autofueled',
		data: {
			title: 'Zemljevid točenj goriva',
		},
	},
];
