import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';
import { EverythingTyreComponent } from './everything-tyre/everything-tyre.component';
import { AllTyresComponent } from './all-tyres/all-tyres.component';
import { AllChangesComponent } from './all-changes/all-changes.component';

const routes: Routes = [
	{
		path: '',
		canActivate: [AuthGuard],
		component: EverythingTyreComponent,
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'changes' },
			{ path: 'tyres', canActivate: [AuthGuard], component: AllTyresComponent },
			{ path: 'changes', canActivate: [AuthGuard], component: AllChangesComponent, pathMatch: 'full' },
		],
	},
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class TyreRoutingModule {}
