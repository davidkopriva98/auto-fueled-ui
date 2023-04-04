import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AllStopsMapComponent } from './all-stops-map/all-stops-map.component';

const routes: Routes = [
	{ path: '', pathMatch: 'full', component: AllStopsMapComponent, title: 'Zemljevid točenj goriva - Autofueled' },
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class MapRoutingModule {}
