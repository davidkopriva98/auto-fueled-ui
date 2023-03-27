import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { EditKilometresComponent } from './edit-kilometres/edit-kilometres.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { SelectStopToEditComponent } from './select-stop-to-edit/select-stop-to-edit.component';

const routes: Routes = [
	{
		path: 'driving',
		component: EditDrivingDataComponent,
		title: 'Urejanje lokacije in načina vožnje',
		canActivate: [AuthGuard],
	},
	{ path: 'distance', component: EditKilometresComponent, title: 'Urejanje kilometrov', canActivate: [AuthGuard] },
	{ path: 'stop', component: SelectStopToEditComponent, title: 'Izberi tankanje', canActivate: [AuthGuard] },
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class EditFuelDetailsRoutingModule {}
