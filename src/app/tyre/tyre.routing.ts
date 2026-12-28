import { Routes } from '@angular/router';

import { vehicleStopResolver } from '../reports/resolvers/vehicle-stop.resolver';
import { tyresResolver } from './resolvers/tyres.resolver';

export const tyresChildRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'changes' },
	{
		path: 'changes',
		loadComponent: () =>
			import('./views/tyre-changes-view/tyre-changes-view.component').then((m) => m.TyreChangesViewComponent),
	},
	{
		path: 'all',
		title: 'Pnevmatike',
		loadComponent: () => import('./views/tyres-view/tyres-view.component').then((m) => m.TyresViewComponent),
		resolve: { stops: vehicleStopResolver },
	},
];

export const tyreRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./views/tyre-navigation-view/tyre-navigation-view.component').then(
				(m) => m.TyreNavigationViewComponent,
			),
		title: 'Pnevmatike - Autofueled',
		children: tyresChildRoutes,
	},
];

export const createTyresRoutes: Routes = [
	{
		path: '',
		loadComponent: () => import('./manage-tyre/add-tyre/add-tyre.component').then((m) => m.AddTyreComponent),
		title: 'Nova pnevmatika - Autofueled',
		data: {
			title: 'Dodaj novo pnevmatiko',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
	{
		path: 'change',
		loadComponent: () =>
			import('./manage-tyre-change/add-tyre-change/add-tyre-change.component').then(
				(m) => m.AddTyreChangeComponent,
			),
		title: 'Nova menjava pnevmatik - Autofueled',
		data: {
			title: 'Dodaj novo menjavo pnevmatik',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
];

export const editTyresRoutes: Routes = [
	{
		path: ':tyreId',
		loadComponent: () => import('./manage-tyre/edit-tyre/edit-tyre.component').then((m) => m.EditTyreComponent),
		title: 'Urejanje pnevmatika - Autofueled',
		data: {
			title: 'Urejanje pnevmatiko',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
	{
		path: 'change/:tyreChangeId',
		loadComponent: () =>
			import('./manage-tyre-change/edit-tyre-change/edit-tyre-change.component').then(
				(m) => m.EditTyreChangeComponent,
			),
		title: 'Urejanje menjave pnevmatik - Autofueled',
		data: {
			title: 'Urejanje menjave pnevmatik',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
];
