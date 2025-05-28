import { Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';







import { tyresResolver } from './resolvers/tyres.resolver';

export const tyreRoutes: Routes = [
	{
		path: '',
		loadComponent: () => import('./tyres-main-page/tyres-main-page.component').then(m => m.TyresMainPageComponent),
		title: 'Pnevmatike',
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'changes' },
			{
				path: 'all',
				title: 'Pnevmatike',
				canActivate: [AuthGuard],
				loadComponent: () => import('./all-tyres/all-tyres.component').then(m => m.AllTyresComponent),
				data: { title: 'Pnevmatike', cache: false },
			},
			{
				path: 'changes',
				canActivate: [AuthGuard],
				loadComponent: () => import('./all-changes/all-changes.component').then(m => m.AllChangesComponent),
				title: 'Menjava pnevmatik',
				pathMatch: 'full',
				data: { title: 'Menjava pnevmatik', cache: false },
			},
		],
	},
	{
		path: 'add',
		loadComponent: () => import('./manage-tyre/add-tyre/add-tyre.component').then(m => m.AddTyreComponent),
		title: 'Dodaj novo pnevmatiko',
		data: {
			resetCache: ['Menjava pnevmatik', 'Pnevmatike'],
		},
	},
	{
		path: 'edit/:tyreId',
		loadComponent: () => import('./manage-tyre/edit-tyre/edit-tyre.component').then(m => m.EditTyreComponent),
		title: 'Uredi pnevmatiko',
		data: {
			resetCache: ['Menjava pnevmatik', 'Pnevmatike'],
		},
	},
	{
		path: 'changes/add',
		loadComponent: () => import('./manage-tyre-change/add-tyre-change/add-tyre-change.component').then(m => m.AddTyreChangeComponent),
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
		loadComponent: () => import('./manage-tyre-change/edit-tyre-change/edit-tyre-change.component').then(m => m.EditTyreChangeComponent),
		title: 'Uredi menjavo pnevmatik',
		resolve: {
			tyres: tyresResolver,
		},
		data: {
			resetCache: ['Menjava pnevmatik', 'Pnevmatike'],
		},
	},
];
