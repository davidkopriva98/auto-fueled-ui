import { Route, Routes } from '@angular/router';

import { AddCostComponent } from './manage-cost/add-cost/add-cost.component';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';

import { EditCostComponent } from './manage-cost/edit-cost/edit-cost.component';

export const costRoutes: Routes = [
	{
		path: 'cost',
		loadComponent: () => import('./views/costs-view/costs-view.component').then((m) => m.CostsViewComponent),
		title: 'Stroški - Autofueled',
		data: {
			title: 'Stroški',
			cache: false,
			resetCache: ['Dodajanje stroška - Autofueled', 'Urejanje stroška - Autofueled'],
		},
	},
	{
		path: 'cost/:costId',
		loadComponent: () =>
			import('./views/cost-details-view/cost-details-view.component').then((m) => m.CostDetailsViewComponent),
		data: { title: 'Podrobnosti stroška', displayingService: false },
		title: 'Podrobnosti stroška - Autofueled',
	},
];

export const createCostRoute: Route = {
	path: 'cost',
	component: AddCostComponent,
	title: 'Dodajanje stroška - Autofueled',
	data: { title: 'Dodaj nov strošek', resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'], cache: false },
	resolve: { costTypesResponse: costTypesResolver },
};

export const editCostRoute: Route = {
	path: 'cost/:costId',
	component: EditCostComponent,
	title: 'Urejanje stroška - Autofueled',
	data: { title: 'Uredi strošek', resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'], cache: false },
	resolve: { costTypesResponse: costTypesResolver },
};
