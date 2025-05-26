import { Route, Routes } from '@angular/router';
import { CostsViewComponent } from './views/costs-view/costs-view.component';
import { AddCostComponent } from './manage-cost/add-cost/add-cost.component';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { CostDetailsViewComponent } from './views/cost-details-view/cost-details-view.component';
import { EditCostComponent } from './manage-cost/edit-cost/edit-cost.component';

export const costRoutes: Routes = [
	{
		path: 'cost',
		component: CostsViewComponent,
		title: 'Stroški - Autofueled',
		data: {
			title: 'Stroški',
			cache: false,
			resetCache: ['Dodajanje stroška - Autofueled', 'Urejanje stroška - Autofueled'],
		},
	},
	{
		path: 'cost/:costId',
		component: CostDetailsViewComponent,
		data: { title: 'Podrobnosti stroška', displayingService: false },
		title: 'Podrobnosti stroška - Autofueled',
	},
];

export const createCostRoute: Route = {
	path: 'cost',
	component: AddCostComponent,
	title: 'Dodajanje stroška - Autofueled',
	data: { title: 'Dodaj nov strošek', resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'], cache: true },
	resolve: { costTypesResponse: costTypesResolver },
};

export const editCostRoute: Route = {
	path: 'cost/:costId',
	component: EditCostComponent,
	title: 'Urejanje stroška - Autofueled',
	data: { title: 'Uredi strošek', resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'], cache: true },
	resolve: { costTypesResponse: costTypesResolver },
};
