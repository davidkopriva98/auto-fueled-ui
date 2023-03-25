import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EditFuelDetailsRoutingModule } from './edit-fuel-details-routing.module';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { PipesModule } from '../pipes/pipes.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

@NgModule({
	declarations: [EditDrivingDataComponent],
	imports: [CommonModule, EditFuelDetailsRoutingModule, ComponentsModule, MaterialModule, PipesModule, MtxLoaderModule],
})
export class EditFuelDetailsModule {}
