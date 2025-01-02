import { Routes } from '@angular/router';
import { AllCostsComponent } from '../cost/all-costs/all-costs.component';
import { AddCostComponent } from '../cost/manage-cost/add-cost/add-cost.component';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { CostDetailsComponent } from '../cost/cost-details/cost-details.component';
import { EditCostComponent } from '../cost/manage-cost/edit-cost/edit-cost.component';

export const serviceRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		component: AllCostsComponent,
		title: 'Servisi - Autofueled',
		data: {
			onlyServices: true,
			title: 'Servisi',
			cache: true,
			resetCache: ['Dodajanje servisa - Autofueled', 'Urejanje servisa - Autofueled'],
		},
	},
	{
		path: 'add',
		component: AddCostComponent,
		title: 'Dodajanje servisa - Autofueled',
		data: {
			title: 'Dodaj nov servis',
			onlyServices: true,
			resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'],
			cache: true,
		},
		resolve: { costTypesResponse: costTypesResolver },
	},
	{
		path: ':costId',
		component: CostDetailsComponent,
		data: { title: 'Podrobnosti servisa', displayingService: true },
		title: 'Podrobnosti servisa - Autofueled',
	},
	{
		path: ':costId/edit',
		component: EditCostComponent,
		title: 'Urejanje servisa - Autofueled',
		data: { title: 'Uredi servis', onlyServices: true, resetCache: ['Stroški - Autofueled'], cache: true },
		resolve: { costTypesResponse: costTypesResolver },
	},
];
