import { Routes } from '@angular/router';
import { VehiclesViewComponent } from './views/vehicles-view/vehicles-view.component';
import { VehicleAnalyticsComponent } from './views/vehicle-analytics/vehicle-analytics.component';

export const vehicleRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: VehiclesViewComponent,
		title: 'Vozila - Autofueled',
		data: { cache: true, title: 'Vozila' },
	},
	{
		path: 'add',
		redirectTo: 'error',
	},
	{
		path: ':vehicleId/edit',
		redirectTo: 'error',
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
];
