import { Routes } from '@angular/router';
import { TripsViewComponent } from './views/trips-view/trips-view.component';

export const tripRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: TripsViewComponent,
		title: 'Shranjene poti - Autofueled',
		data: { cache: true, title: 'Shranjene poti' },
	},
];
