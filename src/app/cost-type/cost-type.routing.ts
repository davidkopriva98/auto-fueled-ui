import { Routes } from '@angular/router';
import { AllCostTypesComponent } from './all-cost-types/all-cost-types.component';
import { costTypesResolver } from './resolvers/cost-types.resolver';

export const costTypeRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		component: AllCostTypesComponent,
		title: 'Vrste stroškov - Autofueled',
		resolve: {
			costTypesResponse: costTypesResolver,
		},
		data: {
			title: 'Vrste stroškov',
		},
	},
];
