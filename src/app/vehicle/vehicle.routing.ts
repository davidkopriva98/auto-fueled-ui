import { Routes } from '@angular/router';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleAnalyticsComponent } from './vehicle-analytics/vehicle-analytics.component';
import { CreateTripComponent } from '../trips/create-edit-saved-route/create-trip/create-trip.component';
import { EditTripComponent } from '../trips/create-edit-saved-route/edit-trip/edit-trip.component';

export const vehicleRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: AllVehiclesComponent,
		title: 'Vozila - Autofueled',
		data: { cache: true, title: 'Vozila' },
	},
	{
		path: 'add',
		component: AddVehicleComponent,
		title: 'Dodajanje vozila - Autofueled',
		data: { resetCache: ['Vozila - Autofueled'], title: 'Dodajanje vozila' },
	},
	{
		path: ':vehicleId/edit',
		component: EditVehicleComponent,
		title: 'Urejanje vozila - Autofueled',
		data: { resetCache: ['Vozila - Autofueled'], title: 'Urejanje vozila' },
	},
	{
		path: ':vehicleId/analytics',
		component: VehicleAnalyticsComponent,
		title: 'Statistika vozila - Autofueled',
		data: {
			cache: true,
			title: 'Statistika vozila',
		},
	},
	{
		path: ':vehicleId/trip/add',
		component: CreateTripComponent,
		title: 'Shrani pot - Autofueled',
		data: {
			allowTemporary: true,
			cache: false,
			title: 'Shrani pot',
			resetCache: ['Shranjene poti - Autofueled'],
		},
	},
	{
		path: ':vehicleId/trip/:tripId/edit',
		component: EditTripComponent,
		title: 'Uredi pot - Autofueled',
		data: {
			allowTemporary: true,
			cache: false,
			title: 'Uredi pot',
			resetCache: ['Shranjene poti - Autofueled'],
		},
	},
];
