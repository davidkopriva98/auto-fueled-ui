import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { VehicleFuelComponent } from './vehicle-fuel/vehicle-fuel.component';
import { AddFuelComponent } from './manage-vehicle-fuel/add-fuel/add-fuel.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: AllVehiclesComponent },
	{ path: 'vehicle/add', component: AddVehicleComponent },
	{ path: 'vehicle/:id/edit', component: EditVehicleComponent },
	{
		path: 'vehicle/:id',
		component: VehicleDetailsComponent,
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'fuel' },
			{ path: 'fuel', pathMatch: 'full', component: VehicleFuelComponent },
		],
	},
	{ path: 'vehicle/:id/fuel/add', component: AddFuelComponent },
	{ path: '**', component: PageNotFoundComponent },
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule],
})
export class AppRoutingModule {}
