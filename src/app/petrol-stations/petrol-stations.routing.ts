import { Routes } from '@angular/router';
import { PetrolStationsViewComponent } from './views/petrol-stations-view/petrol-stations-view.component';

export const petrolStationRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		component: PetrolStationsViewComponent,
		title: 'Bencinske postaje - Autofueled',
		data: { cache: true, title: 'Bencinske postaje' },
	},
];
