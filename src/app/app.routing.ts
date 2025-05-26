import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { SelectedVehicleViewComponent } from './selected-vehicle/view/selected-vehicle-view/selected-vehicle-view.component';
import {
	createToVehicleRoutes,
	editToVehicleRoutes,
	selectedVehicleChildRoutes,
} from './selected-vehicle/selected-vehicle.routing';
import { CreateEditToVehicleViewComponent } from './selected-vehicle/view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component';
import { AuthGuard } from '@auth0/auth0-angular';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
		loadChildren: () => import('./vehicle/vehicle.routing').then((r) => r.vehicleRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId',
		canActivateChild: [AuthGuard],
		component: SelectedVehicleViewComponent,
		children: selectedVehicleChildRoutes,
	},
	{
		path: 'vehicle/:vehicleId/add',
		canActivateChild: [AuthGuard],
		component: CreateEditToVehicleViewComponent,
		children: createToVehicleRoutes,
	},
	{
		path: 'vehicle/:vehicleId/edit',
		canActivateChild: [AuthGuard],
		component: CreateEditToVehicleViewComponent,
		children: editToVehicleRoutes,
	},
	{
		path: 'vehicle/:vehicleId/tyre',
		loadChildren: () => import('./tyre/tyre.routing').then((r) => r.tyreRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'petrol-station',
		loadChildren: () => import('./petrol-stations/petrol-stations.routing').then((r) => r.petrolStationRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'cost/type',
		loadChildren: () => import('./cost-type/cost-type.routing').then((r) => r.costTypeRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'trip',
		loadChildren: () => import('./trips/trips.routing').then((r) => r.tripRoutes),
		canActivate: [AuthGuard],
	},
	{ path: 'error', component: PageNotFoundComponent, title: 'Autofueled' },
	{ path: '**', redirectTo: 'error' },
];
