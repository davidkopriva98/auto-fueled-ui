import { Routes } from '@angular/router';
import { AllCostsComponent } from './all-costs/all-costs.component';
import { AddCostComponent } from './manage-cost/add-cost/add-cost.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { costTypesResolver } from '../cost-type/resolvers/cost-types.resolver';
import { CostDetailsComponent } from './cost-details/cost-details.component';

export const costRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		canActivate: [AuthGuard],
		component: AllCostsComponent,
		title: 'Stroški - Autofueled',
		data: { cache: true },
	},
	{
		path: 'add',
		component: AddCostComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje stroška - Autofueled',
		data: { resetCache: ['Stroški - Autofueled'] },
		resolve: { costTypesResponse: costTypesResolver },
	},
	{
		path: ':costId',
		component: CostDetailsComponent,
		canActivate: [AuthGuard],
		title: 'Podrobnosti stroška - Autofueled',
	},
	/*{
		path: ':vehicleId/edit',
		component: EditVehicleComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje vozila - Autofueled',
		data: { resetCache: ['Vozila - Autofueled'] },
	},
	{
		path: ':vehicleId/analytics',
		component: VehicleAnalyticsComponent,
		canActivate: [AuthGuard],
		title: 'Statistika vozila - Autofueled',
	},*/
];
