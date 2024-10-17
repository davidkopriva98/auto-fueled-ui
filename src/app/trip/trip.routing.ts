import { Routes } from '@angular/router';
import { CreateTripComponent } from './create-edit-trip/create-trip/create-trip.component';
import { EditTripComponent } from './create-edit-trip/edit-trip/edit-trip.component';
import { DirectionsMapComponent } from '../map/directions-map/directions-map.component';

export const tripRoutes: Routes = [
	{
		path: 'add',
		component: CreateTripComponent,
		title: 'Shrani vožnjo - Autofueled',
		data: {
			cache: false,
			title: 'Shrani vožnjo',
		},
	},
	{
		path: 'add/map',
		component: DirectionsMapComponent,
		title: 'Vožnja - Autofueled',
		data: {
			cache: false,
			title: 'Vožnja',
		},
	},
	{
		path: 'edit/:tripId',
		component: EditTripComponent,
		title: 'Uredi vožnjo - Autofueled',
		data: {
			cache: false,
			title: 'Uredi vožnjo',
		},
	},
];
