import { Routes } from '@angular/router';
import { CostTypesViewComponent } from './views/cost-types-view/cost-types-view.component';

export const costTypeRoutes: Routes = [
	{
		path: '',
		component: CostTypesViewComponent,
		title: 'Vrste stroškov - Autofueled',
		data: {
			title: 'Vrste stroškov',
		},
	},
];
