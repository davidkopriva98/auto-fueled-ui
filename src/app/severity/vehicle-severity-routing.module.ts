import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehicleSeverityComponent } from './vehicle-severity/vehicle-severity.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: VehicleSeverityComponent, title: 'Barvna lestvica - Autofueled' },
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class VehicleSeverityRoutingModule {}
