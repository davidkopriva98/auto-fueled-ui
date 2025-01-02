import { Routes } from '@angular/router';
import { AllCostsComponent } from './all-costs/all-costs.component';
import { AddCostComponent } from './manage-cost/add-cost/add-cost.component';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { CostDetailsComponent } from './cost-details/cost-details.component';
import { EditCostComponent } from './manage-cost/edit-cost/edit-cost.component';

export const costRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		component: AllCostsComponent,
		title: 'Stroški - Autofueled',
		data: {
			title: 'Stroški',
			cache: true,
			resetCache: ['Dodajanje stroška - Autofueled', 'Urejanje stroška - Autofueled'],
		},
	},
	{
		path: 'add',
		component: AddCostComponent,
		title: 'Dodajanje stroška - Autofueled',
		data: { title: 'Dodaj nov strošek', resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'], cache: true },
		resolve: { costTypesResponse: costTypesResolver },
	},
	{
		path: ':costId',
		component: CostDetailsComponent,
		data: { title: 'Podrobnosti stroška', displayingService: false },
		title: 'Podrobnosti stroška - Autofueled',
	},
	{
		path: ':costId/edit',
		component: EditCostComponent,
		title: 'Urejanje stroška - Autofueled',
		data: { title: 'Uredi strošek', resetCache: ['Stroški - Autofueled', 'Servisi - Autofueled'], cache: true },
		resolve: { costTypesResponse: costTypesResolver },
	},
];
