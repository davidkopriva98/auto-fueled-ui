import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { VehicleRoutingModule } from './vehicle-routing.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ManageVehicleComponent } from './manage-vehicle/manage-vehicle.component';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { ReactiveFormsModule } from '@angular/forms';
import { VehicleCardComponent } from './components/vehicle-card/vehicle-card.component';
import { VehicleAnalyticsComponent } from './vehicle-analytics/vehicle-analytics.component';
import { VehicleInputOptionsComponent } from './vehicle-input-options/vehicle-input-options.component';

@NgModule({
	declarations: [
		AllVehiclesComponent,
		ManageVehicleComponent,
		AddVehicleComponent,
		EditVehicleComponent,
		VehicleCardComponent,
		VehicleAnalyticsComponent,
		VehicleInputOptionsComponent,
	],
	imports: [
		CommonModule,
		ComponentsModule,
		MaterialModule,
		VehicleRoutingModule,
		MtxLoaderModule,
		ReactiveFormsModule,
		NgOptimizedImage,
	],
})
export class VehicleModule {}
