import { Routes } from '@angular/router';

import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';

export const serviceRoutes: Routes = [
	{
		path: '',
		loadComponent: () => import('../cost/views/costs-view/costs-view.component').then((m) => m.CostsViewComponent),
		title: 'Servisi - Autofueled',
		data: {
			onlyServices: true,
			title: 'Servisi',
		},
	},
	{
		path: ':costId',
		loadComponent: () =>
			import('../cost/views/cost-details-view/cost-details-view.component').then((m) => m.CostDetailsViewComponent),
		data: { title: 'Podrobnosti servisa', displayingService: true },
		title: 'Podrobnosti servisa - Autofueled',
	},
];

export const createServiceRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('../cost/manage-cost/add-cost/add-cost.component').then((m) => m.AddCostComponent),
		title: 'Dodajanje servisa - Autofueled',
		data: {
			title: 'Dodaj nov servis',
			onlyServices: true,
		},
		resolve: { costTypesResponse: costTypesResolver },
	},
];

export const editServiceRoutes: Routes = [
	{
		path: ':costId',
		loadComponent: () =>
			import('../cost/manage-cost/edit-cost/edit-cost.component').then((m) => m.EditCostComponent),
		title: 'Urejanje servisa - Autofueled',
		data: {
			title: 'Uredi servis',
			onlyServices: true,
		},
		resolve: { costTypesResponse: costTypesResolver },
	},
];
