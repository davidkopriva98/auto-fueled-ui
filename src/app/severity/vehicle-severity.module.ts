import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { VehicleSeverityComponent } from './vehicle-severity/vehicle-severity.component';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { VehicleSeverityRoutingModule } from './vehicle-severity-routing.module';
import { ColourCardComponent } from './components/colour-card/colour-card.component';
import { SkeletonColourCardComponent } from './components/skeleton-colour-card/skeleton-colour-card.component';
import { ColourSeverityDialogComponent } from './components/colour-severity-dialog/colour-severity-dialog.component';
import { MtxColorpickerModule } from '@ng-matero/extensions/colorpicker';

@NgModule({
	declarations: [
		VehicleSeverityComponent,
		ColourCardComponent,
		SkeletonColourCardComponent,
		ColourSeverityDialogComponent,
	],
	imports: [
		VehicleSeverityRoutingModule,
		CommonModule,
		ComponentsModule,
		MaterialModule,
		ReactiveFormsModule,
		MtxLoaderModule,
		MtxColorpickerModule,
		NgOptimizedImage,
	],
	exports: [],
})
export class VehicleSeverityModule {}
