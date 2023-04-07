import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { EverythingTyreComponent } from './everything-tyre/everything-tyre.component';
import { TyreRoutingModule } from './tyre-routing.module';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ReactiveFormsModule } from '@angular/forms';
import { PipesModule } from '../pipes/pipes.module';
import { AllTyresComponent } from './all-tyres/all-tyres.component';
import { AllChangesComponent } from './all-changes/all-changes.component';

@NgModule({
	declarations: [EverythingTyreComponent, AllTyresComponent, AllChangesComponent],
	imports: [
		CommonModule,
		TyreRoutingModule,
		ComponentsModule,
		MaterialModule,
		MtxLoaderModule,
		ReactiveFormsModule,
		PipesModule,
		NgOptimizedImage,
	],
})
export class TyreModule {}
