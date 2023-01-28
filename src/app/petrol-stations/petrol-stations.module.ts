import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AllPetrolStationsComponent } from './all-petrol-stations/all-petrol-stations.component';
import { ManagePetrolStationComponent } from './manage-petrol-station/manage-petrol-station.component';
import { PetrolStationsRoutingModule } from './petrol-stations-routing.module';
import { PetrolStationCardComponent } from './components/petrol-station-card/petrol-station-card.component';
import { ComponentsModule } from '../components/components.module';
import { SkeletonPetrolStationCardComponent } from './components/skeleton-petrol-station-card/skeleton-petrol-station-card.component';
import { MaterialModule } from '../material-module/material.module';
import { AddPetrolStationComponent } from './manage-petrol-station/add-petrol-station/add-petrol-station.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { EditPetrolStationComponent } from './manage-petrol-station/edit-petrol-station/edit-petrol-station.component';

@NgModule({
	declarations: [
		AllPetrolStationsComponent,
		ManagePetrolStationComponent,
		PetrolStationCardComponent,
		SkeletonPetrolStationCardComponent,
		AddPetrolStationComponent,
  EditPetrolStationComponent,
	],
	imports: [
		CommonModule,
		PetrolStationsRoutingModule,
		ComponentsModule,
		MaterialModule,
		ReactiveFormsModule,
		MtxLoaderModule,
	],
	exports: [],
})
export class PetrolStationsModule {}
