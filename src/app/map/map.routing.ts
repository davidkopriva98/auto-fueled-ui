import { Routes } from '@angular/router';
import { AllStopsMapComponent } from './all-stops-map/all-stops-map.component';

export const mapRoutes: Routes = [
	{
		path: '',
		component: AllStopsMapComponent,
		title: 'Zemljevid točenj goriva - Autofueled',
		data: {
			title: 'Zemljevid točenj goriva',
		},
	},
];
