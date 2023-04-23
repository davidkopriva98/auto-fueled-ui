import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FuelRoutingModule } from './fuel-routing.module';
import { AllConsumptionComponent } from './all-consumption/all-consumption.component';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';
import { PipesModule } from '../pipes/pipes.module';
import { AddConsumptionComponent } from './add-consumption/add-consumption.component';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { EditKilometresComponent } from './edit-kilometres/edit-kilometres.component';
import { GenericEdit } from './helpers/generic-edit';
import { SelectStopToEditComponent } from './select-stop-to-edit/select-stop-to-edit.component';
import { ManageVehicleStopComponent } from './manage-vehicle-stop/manage-vehicle-stop.component';
import { AddVehicleStopComponent } from './manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component';
import { EditVehicleStopComponent } from './manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component';
import { EditPartConsumptionBottomSheetComponent } from './components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';
import { InputDrivingModeComponent } from './components/input-driving-mode/input-driving-mode.component';
import { SelectFuelPriceBottomSheetComponent } from './components/select-fuel-price-bottom-sheet/select-fuel-price-bottom-sheet.component';
import { SelectFuelStationDialogComponent } from './components/select-fuel-station-dialog/select-fuel-station-dialog.component';
import { InputDrivingLocationComponent } from './components/input-driving-location/input-driving-location.component';
import { StopInsetComponent } from './components/stop-inset/stop-inset.component';
import { InputLitresComponent } from './components/input-litres/input-litres.component';
import { InputLocationComponent } from './components/input-location/input-location.component';
import { AddStopConsumptionBottomSheetComponent } from './components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { ConsumptionCardComponent } from './components/consumption-card/consumption-card.component';
import { AddTripComponent } from './add-trip/add-trip.component';

@NgModule({
	declarations: [
		AllConsumptionComponent,
		ConsumptionDetailsComponent,
		AddConsumptionComponent,
		EditDrivingDataComponent,
		EditKilometresComponent,
		GenericEdit,
		SelectStopToEditComponent,
		ManageVehicleStopComponent,
		AddVehicleStopComponent,
		EditVehicleStopComponent,
		InputDrivingModeComponent,
		EditPartConsumptionBottomSheetComponent,
		SelectFuelPriceBottomSheetComponent,
		SelectFuelStationDialogComponent,
		InputDrivingLocationComponent,
		StopInsetComponent,
		InputLitresComponent,
		InputLocationComponent,
		AddStopConsumptionBottomSheetComponent,
		ConsumptionCardComponent,
		AddTripComponent,
	],
	imports: [
		CommonModule,
		FuelRoutingModule,
		ComponentsModule,
		MaterialModule,
		MtxLoaderModule,
		ReactiveFormsModule,
		PipesModule,
		FormsModule,
		NgOptimizedImage,
	],
})
export class FuelModule {}
