import { Route, Routes } from '@angular/router';

import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { AddCostComponent } from './manage-cost/add-cost/add-cost.component';
import { EditCostComponent } from './manage-cost/edit-cost/edit-cost.component';

export const costRoutes: Routes = [
	{
		path: 'cost',
		loadComponent: () => import('./views/costs-view/costs-view.component').then((m) => m.CostsViewComponent),
		title: 'Stroški - Autofueled',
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
	resolve: { costTypesResponse: costTypesResolver },
};

export const editCostRoute: Route = {
	path: 'cost/:costId',
	component: EditCostComponent,
	title: 'Urejanje stroška - Autofueled',
	resolve: { costTypesResponse: costTypesResolver },
};
