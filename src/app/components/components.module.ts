import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { AddStopConsumptionBottomSheetComponent } from './add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { ConsumptionCardComponent } from './consumption-card/consumption-card.component';
import { FooterComponent } from './footer/footer.component';
import { ImageUploadComponent } from './image-upload/image-upload.component';
import { InputDateComponent } from './input-date/input-date.component';
import { InputLitresComponent } from './input-litres/input-litres.component';
import { InputLocationComponent } from './input-location/input-location.component';
import { LabelManageComponent } from './label-manage/label-manage.component';
import { ManageDefaultSortBottomSheetComponent } from './manage-default-sort-bottom-sheet/manage-default-sort-bottom-sheet.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { SkeletonVehicleCardComponent } from './skeleton-vehicle-card/skeleton-vehicle-card.component';
import { StopInsetComponent } from './stop-inset/stop-inset.component';
import { VehicleCardComponent } from './vehicle-card/vehicle-card.component';
import { MaterialModule } from '../material-module/material.module';
import { RouterLink } from '@angular/router';
import { DragAndDropDirective } from '../directives/drag-and-drop.directive';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertComponent } from './alert/alert.component';
import { AuthButtonComponent } from './auth-button/auth-button.component';
import { VehicleStatsComponent } from './vehicle-stats/vehicle-stats.component';
import { SelectFuelPriceBottomSheetComponent } from './select-fuel-price-bottom-sheet/select-fuel-price-bottom-sheet.component';
import { SelectFuelStationDialogComponent } from './select-fuel-station-dialog/select-fuel-station-dialog.component';
import { InputDrivingLocationComponent } from './input-driving-location/input-driving-location.component';
import { PipesModule } from '../pipes/pipes.module';
import { OpenLayersMapComponent } from './open-layers-map/open-layers-map.component';
import { EditPartConsumptionBottomSheetComponent } from './edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';
import { InputDrivingModeComponent } from './input-driving-mode/input-driving-mode.component';

@NgModule({
	declarations: [
		AddStopConsumptionBottomSheetComponent,
		ConsumptionCardComponent,
		FooterComponent,
		ImageUploadComponent,
		InputDateComponent,
		InputLitresComponent,
		InputLocationComponent,
		LabelManageComponent,
		ManageDefaultSortBottomSheetComponent,
		NavBarComponent,
		SkeletonVehicleCardComponent,
		StopInsetComponent,
		VehicleCardComponent,
		DragAndDropDirective,
		AlertComponent,
		AuthButtonComponent,
		VehicleStatsComponent,
		SelectFuelPriceBottomSheetComponent,
		SelectFuelStationDialogComponent,
		InputDrivingLocationComponent,
		OpenLayersMapComponent,
		EditPartConsumptionBottomSheetComponent,
		InputDrivingModeComponent,
	],
	exports: [
		AddStopConsumptionBottomSheetComponent,
		ConsumptionCardComponent,
		FooterComponent,
		ImageUploadComponent,
		InputDateComponent,
		InputLitresComponent,
		InputLocationComponent,
		LabelManageComponent,
		ManageDefaultSortBottomSheetComponent,
		NavBarComponent,
		SkeletonVehicleCardComponent,
		StopInsetComponent,
		DragAndDropDirective,
		VehicleCardComponent,
		AlertComponent,
		VehicleStatsComponent,
		InputDrivingLocationComponent,
		OpenLayersMapComponent,
		EditPartConsumptionBottomSheetComponent,
		InputDrivingModeComponent,
	],
	imports: [
		CommonModule,
		MaterialModule,
		RouterLink,
		MtxDatetimepickerModule,
		MtxDateFnsDatetimeModule,
		MtxLoaderModule,
		ReactiveFormsModule,
		NgOptimizedImage,
		FormsModule,
		PipesModule,
	],
})
export class ComponentsModule {}
