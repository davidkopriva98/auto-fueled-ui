import { Routes } from '@angular/router';
import { AllCostsComponent } from './all-costs/all-costs.component';
import { AddCostComponent } from './manage-cost/add-cost/add-cost.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { CostDetailsComponent } from './cost-details/cost-details.component';
import { EditCostComponent } from './manage-cost/edit-cost/edit-cost.component';

export const costRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		canActivate: [AuthGuard],
		component: AllCostsComponent,
		title: 'Stroški - Autofueled',
		data: {
			title: 'Stroški - Autofueled',
			cache: true,
			resetCache: ['Dodajanje stroška - Autofueled', 'Urejanje stroška - Autofueled'],
		},
	},
	{
		path: 'add',
		component: AddCostComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje stroška - Autofueled',
		data: { subTitle: 'Dodaj nov strošek', resetCache: ['Stroški - Autofueled'], cache: true },
		resolve: { costTypesResponse: costTypesResolver },
	},
	{
		path: ':costId',
		component: CostDetailsComponent,
		canActivate: [AuthGuard],
		data: { subTitle: 'Podrobnosti stroška', displayingService: false },
		title: 'Podrobnosti stroška - Autofueled',
	},
	{
		path: ':costId/edit',
		component: EditCostComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje stroška - Autofueled',
		data: { subTitle: 'Uredi strošek', resetCache: ['Stroški - Autofueled'], cache: true },
		resolve: { costTypesResponse: costTypesResolver },
	},
];
