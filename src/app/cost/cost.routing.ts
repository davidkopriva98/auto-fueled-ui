import { Routes } from '@angular/router';

import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';

export const costRoutes: Routes = [
	{
		path: '',
		loadComponent: () => import('./views/costs-view/costs-view.component').then((m) => m.CostsViewComponent),
		title: 'Stroški - Autofueled',
	},
	{
		path: ':costId',
		loadComponent: () =>
			import('./views/cost-details-view/cost-details-view.component').then((m) => m.CostDetailsViewComponent),
		data: { title: 'Podrobnosti stroška', displayingService: false },
		title: 'Podrobnosti stroška - Autofueled',
	},
];

export const createCostRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./manage-cost/add-cost/add-cost.component').then((m) => m.AddCostComponent),
		title: 'Dodajanje stroška - Autofueled',
		resolve: { costTypesResponse: costTypesResolver },
	},
];

export const editCostRoutes: Routes = [
	{
		path: ':costId',
		loadComponent: () =>
			import('./manage-cost/edit-cost/edit-cost.component').then((m) => m.EditCostComponent),
		title: 'Urejanje stroška - Autofueled',
		resolve: { costTypesResponse: costTypesResolver },
	},
];
