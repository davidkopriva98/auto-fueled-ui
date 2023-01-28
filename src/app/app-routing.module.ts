import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { VehicleConsumptionComponent } from './vehicle-consumption/vehicle-consumption.component';
import { AddConsumptionComponent } from './manage-vehicle-consumption/add-consumption/add-consumption.component';
import { AddStopComponent } from './manage-vehicle-stop/add-stop/add-stop.component';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: AllVehiclesComponent },
	{ path: 'vehicle/add', component: AddVehicleComponent },
	{ path: 'vehicle/:vehicleId/edit', component: EditVehicleComponent },
	{
		path: 'vehicle/:vehicleId',
		component: VehicleDetailsComponent,
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'fuel' },
			{ path: 'fuel', pathMatch: 'full', component: VehicleConsumptionComponent },
		],
	},
	{ path: 'vehicle/:vehicleId/fuel/add/full', component: AddConsumptionComponent },
	{ path: 'vehicle/:vehicleId/fuel/add/partial', component: AddStopComponent },
	{ path: 'vehicle/:vehicleId/fuel/:consumptionId', component: ConsumptionDetailsComponent },
	{
		path: 'petrol-station',
		loadChildren: () => import('./petrol-stations/petrol-stations.module').then((m) => m.PetrolStationsModule),
	},
	{ path: '**', component: PageNotFoundComponent },
];

@NgModule({
	imports: [RouterModule.forRoot(routes, { paramsInheritanceStrategy: 'always' })],
	exports: [RouterModule],
})
export class AppRoutingModule {}
