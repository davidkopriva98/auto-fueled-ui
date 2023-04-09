import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { EverythingTyreComponent } from './everything-tyre/everything-tyre.component';
import { TyreRoutingModule } from './tyre-routing.module';
import { ComponentsModule } from '../components/components.module';
import { MaterialModule } from '../material-module/material.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PipesModule } from '../pipes/pipes.module';
import { AllTyresComponent } from './all-tyres/all-tyres.component';
import { AllChangesComponent } from './all-changes/all-changes.component';
import { ManageTyreComponent } from './manage-tyre/manage-tyre.component';
import { EditTyreComponent } from './manage-tyre/edit-tyre/edit-tyre.component';
import { AddTyreComponent } from './manage-tyre/add-tyre/add-tyre.component';
import { TyreTypeFriendlyNamePipe } from './pipes/tyre-type-friendly-name.pipe';
import { TyreCardComponent } from './components/tyre-card/tyre-card.component';

@NgModule({
	declarations: [
		EverythingTyreComponent,
		AllTyresComponent,
		AllChangesComponent,
		ManageTyreComponent,
		EditTyreComponent,
		AddTyreComponent,
		TyreTypeFriendlyNamePipe,
  TyreCardComponent,
	],
	imports: [
		CommonModule,
		TyreRoutingModule,
		ComponentsModule,
		MaterialModule,
		MtxLoaderModule,
		ReactiveFormsModule,
		PipesModule,
		NgOptimizedImage,
		FormsModule,
	],
})
export class TyreModule {}
