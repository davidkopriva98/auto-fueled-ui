import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditFuelDetailsRoutingModule } from './edit-fuel-details-routing.module';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { PipesModule } from '../pipes/pipes.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { EditKilometresComponent } from './edit-kilometres/edit-kilometres.component';
import { ReactiveFormsModule } from '@angular/forms';
import { GenericEdit } from './generic-edit';
import { SelectStopToEditComponent } from './select-stop-to-edit/select-stop-to-edit.component';

@NgModule({
	declarations: [EditDrivingDataComponent, EditKilometresComponent, GenericEdit, SelectStopToEditComponent],
	imports: [
		CommonModule,
		EditFuelDetailsRoutingModule,
		ComponentsModule,
		MaterialModule,
		PipesModule,
		MtxLoaderModule,
		ReactiveFormsModule,
	],
})
export class EditFuelDetailsModule {}
