import { Route, Routes } from '@angular/router';
import { tyresResolver } from './resolvers/tyres.resolver';
import { vehicleStopResolver } from '../reports/resolvers/vehicle-stop.resolver';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { EditCostComponent } from '../cost/manage-cost/edit-cost/edit-cost.component';
import { AddTyreComponent } from './manage-tyre/add-tyre/add-tyre.component';
import { AddTyreChangeComponent } from './manage-tyre-change/add-tyre-change/add-tyre-change.component';
import { EditTyreComponent } from './manage-tyre/edit-tyre/edit-tyre.component';
import { EditTyreChangeComponent } from './manage-tyre-change/edit-tyre-change/edit-tyre-change.component';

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

export const createTyresRoute: Route[] = [
	{
		path: 'tyre',
		component: AddTyreComponent,
		title: 'Nova pnevmatika - Autofueled',
		data: {
			title: 'Dodaj novo pnevmatiko',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
	{
		path: 'tyre/change',
		component: AddTyreChangeComponent,
		title: 'Nova menjava pnevmatik - Autofueled',
		data: {
			title: 'Dodaj novo menjavo pnevmatik',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
];

export const editTyresRoute: Route[] = [
	{
		path: 'tyre/:tyreId',
		component: EditTyreComponent,
		title: 'Urejanje pnevmatika - Autofueled',
		data: {
			title: 'Urejanje pnevmatiko',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
	{
		path: 'tyre/change/:tyreChangeId',
		component: EditTyreChangeComponent,
		title: 'Urejanje menjave pnevmatik - Autofueled',
		data: {
			title: 'Urejanje menjave pnevmatik',
		},
		resolve: {
			tyres: tyresResolver,
		},
	},
];
