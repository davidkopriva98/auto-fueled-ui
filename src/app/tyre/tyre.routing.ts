import { Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';
import { TyresMainPageComponent } from './tyres-main-page/tyres-main-page.component';
import { AllTyresComponent } from './all-tyres/all-tyres.component';
import { AllChangesComponent } from './all-changes/all-changes.component';
import { AddTyreComponent } from './manage-tyre/add-tyre/add-tyre.component';
import { EditTyreComponent } from './manage-tyre/edit-tyre/edit-tyre.component';
import { AddTyreChangeComponent } from './manage-tyre-change/add-tyre-change/add-tyre-change.component';
import { EditTyreChangeComponent } from './manage-tyre-change/edit-tyre-change/edit-tyre-change.component';
import { tyresResolver } from './resolvers/tyres.resolver';

export const tyreRoutes: Routes = [
	{
		path: '',
		canActivate: [AuthGuard],
		component: TyresMainPageComponent,
		title: 'Pnevmatike',
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'changes' },
			{
				path: 'all',
				title: 'Pnevmatike',
				canActivate: [AuthGuard],
				component: AllTyresComponent,
				data: { title: 'Pnevmatike', cache: false },
			},
			{
				path: 'changes',
				canActivate: [AuthGuard],
				component: AllChangesComponent,
				title: 'Menjava pnevmatik',
				pathMatch: 'full',
				data: { title: 'Menjava pnevmatik', cache: false },
			},
		],
	},
	{
		path: 'add',
		canActivate: [AuthGuard],
		component: AddTyreComponent,
		title: 'Dodaj novo pnevmatiko',
		data: {
			resetCache: ['Menjava pnevmatik', 'Pnevmatike'],
		},
	},
	{
		path: 'edit/:tyreId',
		canActivate: [AuthGuard],
		component: EditTyreComponent,
		title: 'Uredi pnevmatiko',
		data: {
			resetCache: ['Menjava pnevmatik', 'Pnevmatike'],
		},
	},
	{
		path: 'changes/add',
		canActivate: [AuthGuard],
		component: AddTyreChangeComponent,
		title: 'Dodaj novo menjavo pnevmatik',
		resolve: {
			tyres: tyresResolver,
		},
		data: {
			resetCache: ['Menjava pnevmatik', 'Pnevmatike'],
		},
	},
	{
		path: 'changes/edit/:tyreChangeId',
		canActivate: [AuthGuard],
		component: EditTyreChangeComponent,
		title: 'Uredi menjavo pnevmatik',
		resolve: {
			tyres: tyresResolver,
		},
		data: {
			resetCache: ['Menjava pnevmatik', 'Pnevmatike'],
		},
	},
];
