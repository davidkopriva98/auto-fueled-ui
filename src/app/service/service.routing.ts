import { Route, Routes } from '@angular/router';

import { AddCostComponent } from '../cost/manage-cost/add-cost/add-cost.component';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';

import { EditCostComponent } from '../cost/manage-cost/edit-cost/edit-cost.component';

export const serviceRoutes: Routes = [
	{
		path: 'service',
		loadComponent: () => import('../cost/views/costs-view/costs-view.component').then((m) => m.CostsViewComponent),
		title: 'Servisi - Autofueled',
		data: {
			onlyServices: true,
			title: 'Servisi',
			cache: false,
			resetCache: ['Dodajanje servisa - Autofueled', 'Urejanje servisa - Autofueled'],
		},
	},
	{
		path: 'service/:costId',
		loadComponent: () =>
			import('../cost/views/cost-details-view/cost-details-view.component').then((m) => m.CostDetailsViewComponent),
		data: { title: 'Podrobnosti servisa', displayingService: true },
		title: 'Podrobnosti servisa - Autofueled',
	},
];

export const createServiceRoute: Route = {
	path: 'service',
	component: AddCostComponent,
	title: 'Dodajanje servisa - Autofueled',
	data: {
		title: 'Dodaj nov servis',
		onlyServices: true,
		resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'],
		cache: false,
	},
	resolve: { costTypesResponse: costTypesResolver },
};

export const editServiceRoute: Route = {
	path: 'service/:costId',
	component: EditCostComponent,
	title: 'Urejanje servisa - Autofueled',
	data: {
		title: 'Uredi servis',
		onlyServices: true,
		resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'],
		cache: false,
	},
	resolve: { costTypesResponse: costTypesResolver },
};
