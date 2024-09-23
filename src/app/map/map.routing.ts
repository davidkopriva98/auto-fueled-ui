import { Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';
import { SelectLocationMapComponent } from './select-location-map/select-location-map.component';
import { AllStopsMapComponent } from './all-stops-map/all-stops-map.component';

export const mapRoutes: Routes = [
	{
		path: 'location-select',
		component: SelectLocationMapComponent,
		canActivate: [AuthGuard],
		title: 'Izberi lokacijo - Autofueled',
	},
	{
		path: '',
		component: AllStopsMapComponent,
		canActivate: [AuthGuard],
		title: 'Zemljevid točenj goriva - Autofueled',
		data: {
			title: 'Zemljevid točenj goriva',
		},
	},
];
