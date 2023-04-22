import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';
import { EverythingTyreComponent } from './everything-tyre/everything-tyre.component';
import { AllTyresComponent } from './all-tyres/all-tyres.component';
import { AllChangesComponent } from './all-changes/all-changes.component';
import { AddTyreComponent } from './manage-tyre/add-tyre/add-tyre.component';
import { EditTyreComponent } from './manage-tyre/edit-tyre/edit-tyre.component';
import { AddTyreChangeComponent } from './manage-tyre-change/add-tyre-change/add-tyre-change.component';
import { EditTyreChangeComponent } from './manage-tyre-change/edit-tyre-change/edit-tyre-change.component';

const routes: Routes = [
	{
		path: '',
		canActivate: [AuthGuard],
		component: EverythingTyreComponent,
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'changes' },
			{ path: 'all', canActivate: [AuthGuard], component: AllTyresComponent },
			{ path: 'changes', canActivate: [AuthGuard], component: AllChangesComponent, pathMatch: 'full' },
		],
	},
	{
		path: 'add',
		canActivate: [AuthGuard],
		component: AddTyreComponent,
	},
	{
		path: 'edit/:tyreId',
		canActivate: [AuthGuard],
		component: EditTyreComponent,
	},
	{
		path: 'changes/add',
		canActivate: [AuthGuard],
		component: AddTyreChangeComponent,
	},
	{
		path: 'changes/edit/:tyreChangeId',
		canActivate: [AuthGuard],
		component: EditTyreChangeComponent,
	},
];

@NgModule({
	imports: [RouterModule.forChild(routes)],
	exports: [RouterModule],
})
export class TyreRoutingModule {}
