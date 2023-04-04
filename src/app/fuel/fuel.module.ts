import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FuelRoutingModule } from './fuel-routing.module';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ReactiveFormsModule } from '@angular/forms';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';
import { PipesModule } from '../pipes/pipes.module';
import { AddVehicleConsumptionComponent } from './add-vehicle-consumption/add-vehicle-consumption.component';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { EditKilometresComponent } from './edit-kilometres/edit-kilometres.component';
import { GenericEdit } from './helpers/generic-edit';
import { SelectStopToEditComponent } from './select-stop-to-edit/select-stop-to-edit.component';
import { ManageVehicleStopComponent } from './manage-vehicle-stop/manage-vehicle-stop.component';
import { AddVehicleStopComponent } from './manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component';
import { EditVehicleStopComponent } from './manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component';

@NgModule({
	declarations: [
		VehicleDetailsComponent,
		ConsumptionDetailsComponent,
		AddVehicleConsumptionComponent,
		EditDrivingDataComponent,
		EditKilometresComponent,
		GenericEdit,
		SelectStopToEditComponent,
		ManageVehicleStopComponent,
		AddVehicleStopComponent,
		EditVehicleStopComponent,
	],
	imports: [
		CommonModule,
		FuelRoutingModule,
		ComponentsModule,
		MaterialModule,
		MtxLoaderModule,
		ReactiveFormsModule,
		PipesModule,
	],
})
export class FuelModule {}
