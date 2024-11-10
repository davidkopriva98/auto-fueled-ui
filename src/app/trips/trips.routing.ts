import { Routes } from '@angular/router';
import { CreateTripComponent } from './create-edit-saved-route/create-trip/create-trip.component';
import { EditTripComponent } from './create-edit-saved-route/edit-trip/edit-trip.component';
import { AllTripsComponent } from './all-trips/all-trips.component';

export const tripRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: AllTripsComponent,
		title: 'Shranjene poti - Autofueled',
		data: { cache: true, title: 'Shranjene poti' },
	},
	{
		path: 'add',
		component: CreateTripComponent,
		title: 'Dodajanje shranjene poti - Autofueled',
		data: { resetCache: ['Shranjene poti - Autofueled'], title: 'Dodajanje shranjene poti' },
	},
	{
		path: ':tripId/edit',
		component: EditTripComponent,
		title: 'Urejanje shranjene poti - Autofueled',
		data: { resetCache: ['Shranjene poti - Autofueled'], title: 'Urejanje shranjene poti' },
	},
];
