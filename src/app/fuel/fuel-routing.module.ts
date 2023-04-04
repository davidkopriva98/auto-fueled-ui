import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { AddVehicleConsumptionComponent } from './add-vehicle-consumption/add-vehicle-consumption.component';
import { AddVehicleStopComponent } from './manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component';
import { EditVehicleStopComponent } from './manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { EditKilometresComponent } from './edit-kilometres/edit-kilometres.component';
import { SelectStopToEditComponent } from './select-stop-to-edit/select-stop-to-edit.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: VehicleDetailsComponent, title: 'Poraba goriva - Autofueled' },

	{
		path: ':consumptionId',
		component: ConsumptionDetailsComponent,
		canActivate: [AuthGuard],
		title: 'Podrobnosti porabe - Autofueled',
	},
	{
		path: 'add/full',
		component: AddVehicleConsumptionComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje porabe - Autofueled',
	},
	{
		path: 'add/partial',
		component: AddVehicleStopComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje tankanja - Autofueled',
	},
	{
		path: ':consumptionId/edit/stop/:stopId',
		component: EditVehicleStopComponent,
		canActivate: [AuthGuard],
		title: 'Uredi tankanje - Autofueled',
	},
	{
		path: ':consumptionId/edit/driving',
		component: EditDrivingDataComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje lokacije in načina vožnje',
	},
	{
		path: ':consumptionId/edit/distance',
		component: EditKilometresComponent,
		title: 'Urejanje kilometrov',
		canActivate: [AuthGuard],
	},
	{
		path: ':consumptionId/edit/stop',
		component: SelectStopToEditComponent,
		title: 'Izberi tankanje',
		canActivate: [AuthGuard],
	},
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class FuelRoutingModule {}
