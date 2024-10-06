import { Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';
import { AllStopsMapComponent } from './all-stops-map/all-stops-map.component';

export const mapRoutes: Routes = [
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
