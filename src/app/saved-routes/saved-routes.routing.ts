import { Routes } from '@angular/router';
import { CreateSavedRouteComponent } from './create-edit-saved-route/create-saved-route/create-saved-route.component';
import { EditSavedRouteComponent } from './create-edit-saved-route/edit-saved-route/edit-saved-route.component';
import { AllSavedRoutesComponent } from './all-saved-routes/all-saved-routes.component';

export const savedRoutesRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: AllSavedRoutesComponent,
		title: 'Shranjene poti - Autofueled',
		data: { cache: true, title: 'Shranjene poti' },
	},
	{
		path: 'add',
		component: CreateSavedRouteComponent,
		title: 'Dodajanje shranjene poti - Autofueled',
		data: { resetCache: ['Shranjene poti - Autofueled'], title: 'Dodajanje shranjene poti' },
	},
	{
		path: ':savedRouteId/edit',
		component: EditSavedRouteComponent,
		title: 'Urejanje shranjene poti - Autofueled',
		data: { resetCache: ['Shranjene poti - Autofueled'], title: 'Urejanje shranjene poti' },
	},
];
