import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material-module/material.module';
import { ManageVehicleComponent } from './manage-vehicle/manage-vehicle.component';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { ReactiveFormsModule } from '@angular/forms';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HttpClientModule } from '@angular/common/http';
import { AddConsumptionComponent } from './manage-vehicle-consumption/add-consumption/add-consumption.component';
import { ManageVehicleConsumptionComponent } from './manage-vehicle-consumption/manage-vehicle-consumption.component';
import { VehicleConsumptionComponent } from './vehicle-consumption/vehicle-consumption.component';
import { ManageVehicleStopComponent } from './manage-vehicle-stop/manage-vehicle-stop.component';
import { AddStopComponent } from './manage-vehicle-stop/add-stop/add-stop.component';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';
import { ComponentsModule } from './components/components.module';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

@NgModule({
	declarations: [
		AppComponent,
		ManageVehicleComponent,
		AllVehiclesComponent,
		AddVehicleComponent,
		EditVehicleComponent,
		VehicleDetailsComponent,
		PageNotFoundComponent,
		AddConsumptionComponent,
		ManageVehicleConsumptionComponent,
		VehicleConsumptionComponent,
		ManageVehicleStopComponent,
		AddStopComponent,
		ConsumptionDetailsComponent,
	],
	imports: [
		BrowserModule,
		AppRoutingModule,
		BrowserAnimationsModule,
		ComponentsModule,
		MaterialModule,
		ReactiveFormsModule,
		HttpClientModule,
		MtxDatetimepickerModule,
		MtxDateFnsDatetimeModule,
		MtxLoaderModule,
	],
	exports: [],
	providers: [],
	bootstrap: [AppComponent],
})
export class AppModule {}
