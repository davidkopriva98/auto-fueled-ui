import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllPetrolStationsComponent } from './all-petrol-stations/all-petrol-stations.component';
import { AddPetrolStationComponent } from './manage-petrol-station/add-petrol-station/add-petrol-station.component';
import { EditPetrolStationComponent } from './manage-petrol-station/edit-petrol-station/edit-petrol-station.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: AllPetrolStationsComponent },
	{ path: 'add', component: AddPetrolStationComponent },
	{ path: 'edit/:petrolStationId', component: EditPetrolStationComponent },
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class PetrolStationsRoutingModule {}
