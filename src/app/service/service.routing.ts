import { Routes } from '@angular/router';
import { AuthGuard } from '@auth0/auth0-angular';
import { AllCostsComponent } from '../cost/all-costs/all-costs.component';
import { AddCostComponent } from '../cost/manage-cost/add-cost/add-cost.component';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { CostDetailsComponent } from '../cost/cost-details/cost-details.component';
import { EditCostComponent } from '../cost/manage-cost/edit-cost/edit-cost.component';

export const serviceRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		canActivate: [AuthGuard],
		component: AllCostsComponent,
		title: 'Servisi - Autofueled',
		data: {
			onlyServices: true,
			title: 'Servisi - Autofueled',
			cache: true,
			resetCache: ['Dodajanje servisa - Autofueled', 'Urejanje servisa - Autofueled'],
		},
	},
	{
		path: 'add',
		component: AddCostComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje servisa - Autofueled',
		data: { subTitle: 'Dodaj nov servis', onlyServices: true, resetCache: ['Stroški - Autofueled'], cache: true },
		resolve: { costTypesResponse: costTypesResolver },
	},
	{
		path: ':costId',
		component: CostDetailsComponent,
		canActivate: [AuthGuard],
		data: { subTitle: 'Podrobnosti servisa', displayingService: true },
		title: 'Podrobnosti servisa - Autofueled',
	},
	{
		path: ':costId/edit',
		component: EditCostComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje servisa - Autofueled',
		data: { subTitle: 'Uredi servis', onlyServices: true, resetCache: ['Stroški - Autofueled'], cache: true },
		resolve: { costTypesResponse: costTypesResolver },
	},
];
