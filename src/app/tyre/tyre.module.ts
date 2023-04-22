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
import { ManageTyreChangeComponent } from './manage-tyre-change/manage-tyre-change.component';
import { AddTyreChangeComponent } from './manage-tyre-change/add-tyre-change/add-tyre-change.component';
import { EditTyreChangeComponent } from './manage-tyre-change/edit-tyre-change/edit-tyre-change.component';
import { TyreChangeCardComponent } from './components/tyre-change-card/tyre-change-card.component';
import { TyreIconComponent } from './components/tyre-icon/tyre-icon.component';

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
  ManageTyreChangeComponent,
  AddTyreChangeComponent,
  EditTyreChangeComponent,
  TyreChangeCardComponent,
  TyreIconComponent,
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
