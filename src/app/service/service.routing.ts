import { Route, Routes } from '@angular/router';
import { CostsViewComponent } from '../cost/views/costs-view/costs-view.component';
import { AddCostComponent } from '../cost/manage-cost/add-cost/add-cost.component';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { CostDetailsViewComponent } from '../cost/views/cost-details-view/cost-details-view.component';
import { EditCostComponent } from '../cost/manage-cost/edit-cost/edit-cost.component';

export const serviceRoutes: Routes = [
	{
		path: 'service',
		component: CostsViewComponent,
		title: 'Servisi - Autofueled',
		data: {
			onlyServices: true,
			title: 'Servisi',
			cache: true,
			resetCache: ['Dodajanje servisa - Autofueled', 'Urejanje servisa - Autofueled'],
		},
	},
	{
		path: 'service/:costId',
		component: CostDetailsViewComponent,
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
		cache: true,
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
		cache: true,
	},
	resolve: { costTypesResponse: costTypesResolver },
};
