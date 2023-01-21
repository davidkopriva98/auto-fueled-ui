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
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { ImageUploadComponent } from './components/image-upload/image-upload.component';
import { DragAndDropDirective } from './directives/drag-and-drop.directive';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HttpClientModule } from '@angular/common/http';
import { VehicleBottomSheetComponent } from './components/vehicle-bottom-sheet/vehicle-bottom-sheet.component';
import { AddFuelComponent } from './manage-vehicle-fuel/add-fuel/add-fuel.component';
import { ManageVehicleFuelComponent } from './manage-vehicle-fuel/manage-vehicle-fuel.component';
import { VehicleFuelComponent } from './vehicle-fuel/vehicle-fuel.component';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { LabelManageComponent } from './components/label-manage/label-manage.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { SkeletonVehicleCardComponent } from './components/skeleton-vehicle-card/skeleton-vehicle-card.component';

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
		VehicleBottomSheetComponent,
		AddFuelComponent,
		ManageVehicleFuelComponent,
		VehicleFuelComponent,
		LabelManageComponent,
  SkeletonVehicleCardComponent,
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
	providers: [{ provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'fill' } }],
	bootstrap: [AppComponent],
})
export class AppModule {}
