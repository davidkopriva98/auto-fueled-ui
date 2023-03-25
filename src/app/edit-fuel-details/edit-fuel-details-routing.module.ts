import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';

const routes: Routes = [
	{ path: 'driving', component: EditDrivingDataComponent, title: 'Urejanje lokacije in načina vožnje' },
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class EditFuelDetailsRoutingModule {}
