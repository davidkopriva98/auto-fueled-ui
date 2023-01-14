import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: AllVehiclesComponent },
	{
		path: 'vehicle',
		children: [
			{ path: 'add', component: AddVehicleComponent },
			{ path: 'edit', component: EditVehicleComponent },
			{ path: ':id', component: VehicleDetailsComponent },
		],
	},
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule],
})
export class AppRoutingModule {}
