import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { LoggedOutComponent } from './logged-out/logged-out.component';
import { ConsumptionChartComponent } from './reports/consumption-chart/consumption-chart.component';
import { vehicleSeverityResolver } from './reports/resolvers/vehicle-severity.resolver';
import { vehicleConsumptionResolver } from './reports/resolvers/vehicle-consumption.resolver';
import { FuelPriceChartComponent } from './reports/fuel-price-chart/fuel-price-chart.component';
import { vehicleStopResolver } from './reports/resolvers/vehicle-stop.resolver';

export const routes: Routes = [
	{ path: 'logged-out', component: LoggedOutComponent, title: 'Autofueled' },
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
		loadChildren: () => import('./vehicle/vehicle.routing').then((r) => r.vehicleRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId',
		pathMatch: 'full',
		redirectTo: 'vehicle/:vehicleId/fuel',
	},
	{
		path: 'vehicle/:vehicleId/fuel',
		loadChildren: () => import('./fuel/fuel.routing').then((r) => r.fuelRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/cost',
		loadChildren: () => import('./cost/cost.routing').then((r) => r.costRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/service',
		loadChildren: () => import('./service/service.routing').then((r) => r.serviceRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/map',
		loadChildren: () => import('./map/map.routing').then((r) => r.mapRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/trip',
		loadChildren: () => import('./trip/trip.routing').then((r) => r.tripRoutes),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/severity',
		canActivate: [AuthGuard],
		loadComponent: () =>
			import('./severity/vehicle-severity/vehicle-severity.component').then((m) => m.VehicleSeverityComponent),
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
		path: 'vehicle/:vehicleId/chart',
		loadComponent: () =>
			import('./reports/charts-navigation/charts-navigation.component').then((m) => m.ChartsNavigationComponent),
		canActivate: [AuthGuard],
		title: 'Grafi - Autofueled',
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'consumption' },
			{
				path: 'consumption',
				component: ConsumptionChartComponent,
				resolve: { severities: vehicleSeverityResolver, consumptions: vehicleConsumptionResolver },
			},
			{
				path: 'fuel-price',
				component: FuelPriceChartComponent,
				resolve: { stops: vehicleStopResolver },
			},
		],
	},
	{ path: '**', component: PageNotFoundComponent, title: 'Autofueled' },
];
