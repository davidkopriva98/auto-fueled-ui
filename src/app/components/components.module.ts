import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FooterComponent } from './footer/footer.component';
import { ImageUploadComponent } from './image-upload/image-upload.component';
import { InputDateComponent } from './input-date/input-date.component';
import { LabelManageComponent } from './label-manage/label-manage.component';
import { ManageDefaultSortBottomSheetComponent } from './manage-default-sort-bottom-sheet/manage-default-sort-bottom-sheet.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { MaterialModule } from '../material-module/material.module';
import { RouterLink } from '@angular/router';
import { DragAndDropDirective } from '../directives/drag-and-drop.directive';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertComponent } from './alert/alert.component';
import { AuthButtonComponent } from './auth-button/auth-button.component';
import { PipesModule } from '../pipes/pipes.module';
import { OpenLayersMapComponent } from './open-layers-map/open-layers-map.component';
import { SkeletonVehicleCardComponent } from './skeleton-vehicle-card/skeleton-vehicle-card.component';

@NgModule({
	declarations: [
		FooterComponent,
		ImageUploadComponent,
		InputDateComponent,
		LabelManageComponent,
		ManageDefaultSortBottomSheetComponent,
		NavBarComponent,
		DragAndDropDirective,
		AlertComponent,
		AuthButtonComponent,
		OpenLayersMapComponent,
		SkeletonVehicleCardComponent,
	],
	exports: [
		FooterComponent,
		ImageUploadComponent,
		InputDateComponent,
		LabelManageComponent,
		ManageDefaultSortBottomSheetComponent,
		NavBarComponent,
		DragAndDropDirective,
		AlertComponent,
		OpenLayersMapComponent,
		SkeletonVehicleCardComponent,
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
