import { Routes } from '@angular/router';

export const petrolStationRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		loadComponent: () =>
			import('./views/petrol-stations-view/petrol-stations-view.component').then((m) => m.PetrolStationsViewComponent),
		title: 'Bencinske postaje - Autofueled',
		data: { cache: false, title: 'Bencinske postaje' },
	},
];
