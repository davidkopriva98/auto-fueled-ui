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
import { VehicleCardComponent } from './components/vehicle-card/vehicle-card.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ImageUploadComponent } from './components/image-upload/image-upload.component';
import { DragAndDropDirective } from './directives/drag-and-drop.directive';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HttpClientModule } from '@angular/common/http';
import { ManageVehicleBottomSheetComponent } from './components/manage-vehicle-bottom-sheet/manage-vehicle-bottom-sheet.component';
import { AddConsumptionComponent } from './manage-vehicle-consumption/add-consumption/add-consumption.component';
import { ManageVehicleConsumptionComponent } from './manage-vehicle-consumption/manage-vehicle-consumption.component';
import { VehicleConsumptionComponent } from './vehicle-consumption/vehicle-consumption.component';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { LabelManageComponent } from './components/label-manage/label-manage.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { SkeletonVehicleCardComponent } from './components/skeleton-vehicle-card/skeleton-vehicle-card.component';
import { ConsumptionCardComponent } from './components/consumption-card/consumption-card.component';
import { AddStopConsumptionBottomSheetComponent } from './components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { ManageVehicleStopComponent } from './manage-vehicle-stop/manage-vehicle-stop.component';
import { AddStopComponent } from './manage-vehicle-stop/add-stop/add-stop.component';
import { InputDateComponent } from './components/input-date/input-date.component';
import { InputLitresComponent } from './components/input-litres/input-litres.component';
import { InputLocationComponent } from './components/input-location/input-location.component';
import { StopInsetComponent } from './components/stop-inset/stop-inset.component';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';

@NgModule({
	declarations: [
		AppComponent,
		ManageVehicleComponent,
		AllVehiclesComponent,
		AddVehicleComponent,
		EditVehicleComponent,
		VehicleDetailsComponent,
		VehicleCardComponent,
		NavBarComponent,
		FooterComponent,
		ImageUploadComponent,
		DragAndDropDirective,
		PageNotFoundComponent,
		ManageVehicleBottomSheetComponent,
		AddConsumptionComponent,
		ManageVehicleConsumptionComponent,
		VehicleConsumptionComponent,
		LabelManageComponent,
		SkeletonVehicleCardComponent,
		ConsumptionCardComponent,
		AddStopConsumptionBottomSheetComponent,
		ManageVehicleStopComponent,
		AddStopComponent,
		InputDateComponent,
		InputLitresComponent,
  InputLocationComponent,
  StopInsetComponent,
  ConsumptionDetailsComponent,
	],
	imports: [
		BrowserModule,
		AppRoutingModule,
		BrowserAnimationsModule,
		MaterialModule,
		ReactiveFormsModule,
		HttpClientModule,
		MtxDatetimepickerModule,
		MtxDateFnsDatetimeModule,
		MtxLoaderModule,
	],
	providers: [],
	bootstrap: [AppComponent],
})
export class AppModule {}
