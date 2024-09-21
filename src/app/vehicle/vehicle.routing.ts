import { Routes } from '@angular/router';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleAnalyticsComponent } from './vehicle-analytics/vehicle-analytics.component';

export const vehicleRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: AllVehiclesComponent,
		title: 'Vozila - Autofueled',
		data: { cache: true, title: 'Vozila - Autofueled' },
	},
	{
		path: 'add',
		component: AddVehicleComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje vozila - Autofueled',
		data: { resetCache: ['Vozila - Autofueled'], title: 'Dodajanje vozila - Autofueled' },
	},
	{
		path: ':vehicleId/edit',
		component: EditVehicleComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje vozila - Autofueled',
		data: { resetCache: ['Vozila - Autofueled'], title: 'Urejanje vozila - Autofueled' },
	},
	{
		path: ':vehicleId/analytics',
		component: VehicleAnalyticsComponent,
		canActivate: [AuthGuard],
		title: 'Statistika vozila - Autofueled',
		data: {
			cache: true,
			title: 'Statistika vozila - Autofueled',
		},
	},
];
