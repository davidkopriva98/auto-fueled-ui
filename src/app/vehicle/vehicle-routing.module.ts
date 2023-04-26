import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleInputOptionsComponent } from './vehicle-input-options/vehicle-input-options.component';
import { VehicleAnalyticsComponent } from './vehicle-analytics/vehicle-analytics.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: AllVehiclesComponent, title: 'Vozila - Autofueled' },
	{
		path: 'add',
		component: AddVehicleComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje vozila - Autofueled',
	},
	{
		path: ':vehicleId/edit',
		component: EditVehicleComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje vozila - Autofueled',
	},
	{
		path: ':vehicleId/options',
		component: VehicleInputOptionsComponent,
		canActivate: [AuthGuard],
		title: 'Opcije vozila - Autofueled',
	},
	{
		path: ':vehicleId/analytics',
		component: VehicleAnalyticsComponent,
		canActivate: [AuthGuard],
		title: 'Statistika vozila - Autofueled',
	},
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class VehicleRoutingModule {}
