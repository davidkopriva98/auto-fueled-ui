import { Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';
import { CreateTripComponent } from './create-edit-trip/create-trip/create-trip.component';
import { EditTripComponent } from './create-edit-trip/edit-trip/edit-trip.component';

export const tripRoutes: Routes = [
	{
		path: 'add',
		component: CreateTripComponent,
		canActivate: [AuthGuard],
		title: 'Začasni vožnjo - Autofueled',
	},
	{
		path: 'edit/:tripId',
		component: EditTripComponent,
		canActivate: [AuthGuard],
		title: 'Uredi vožnjo - Autofueled',
	},
];
