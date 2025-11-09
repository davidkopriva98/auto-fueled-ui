import { Routes } from '@angular/router';

export const costTypeRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./views/cost-types-view/cost-types-view.component').then((m) => m.CostTypesViewComponent),
		title: 'Vrste stroškov - Autofueled',
		data: {
			title: 'Vrste stroškov',
		},
	},
];
