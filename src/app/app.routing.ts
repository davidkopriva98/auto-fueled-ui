import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { SelectedVehicleViewComponent } from './selected-vehicle/view/selected-vehicle-view/selected-vehicle-view.component';
import {
	createToVehicleRoutes,
	editToVehicleRoutes,
	selectedVehicleChildRoutes,
} from './selected-vehicle/selected-vehicle.routing';
import { CreateEditToVehicleViewComponent } from './selected-vehicle/view/create-edit-to-vehicle-view/create-edit-to-vehicle-view.component';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
		loadChildren: () => import('./vehicle/vehicle.routing').then((r) => r.vehicleRoutes),
		canActivate: [AuthGuard],
	},
	/*{
		path: 'vehicle/:vehicleId',
		pathMatch: 'full',
		redirectTo: 'vehicle/:vehicleId/fuel',
	},*/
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
		path: 'vehicle/:vehicleId/cost',
		loadChildren: () => import('./cost/cost.routing').then((r) => r.costRoutes),
		canActivate: [AuthGuard],
	},
	/*{
		path: 'vehicle/:vehicleId/fuel',
		loadChildren: () => import('./fuel/fuel.routing').then((r) => r.fuelRoutes),
		canActivate: [AuthGuard],
	},*/
	{
		path: 'vehicle/:vehicleId/service',
		loadChildren: () => import('./service/service.routing').then((r) => r.serviceRoutes),
		canActivate: [AuthGuard],
	},
	/*{
		path: 'vehicle/:vehicleId/map',
		loadChildren: () => import('./map/map.routing').then((r) => r.mapRoutes),
		canActivate: [AuthGuard],
	},*/
	/*{
		path: 'vehicle/:vehicleId/severity',
		canActivate: [AuthGuard],
		loadComponent: () =>
			import('./severity/vehicle-severity/vehicle-severity.component').then((m) => m.VehicleSeverityComponent),
	},*/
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
	/*{
		path: 'vehicle/:vehicleId/chart',
		loadComponent: () =>
			import('./reports/charts-navigation/charts-navigation.component').then((m) => m.ChartsNavigationComponent),
		canActivate: [AuthGuard],
		title: 'Grafi - Autofueled',
		children: reportsChildRoutes,
		data: {
			cache: false,
			title: 'Grafi',
		},
	},*/
	{ path: 'error', component: PageNotFoundComponent, title: 'Autofueled' },
	{ path: '**', redirectTo: 'error' },
];
