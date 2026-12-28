import { Routes } from '@angular/router';

import { vehicleConsumptionResolver } from './resolvers/vehicle-consumption.resolver';
import { vehicleSeverityResolver } from './resolvers/vehicle-severity.resolver';
import { vehicleStopResolver } from './resolvers/vehicle-stop.resolver';

export const reportsChildRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'consumption' },
	{
		path: 'consumption',
		loadComponent: () =>
			import('./consumption-chart/consumption-chart.component').then((m) => m.ConsumptionChartComponent),
		resolve: { severities: vehicleSeverityResolver, consumptions: vehicleConsumptionResolver },
	},
	{
		path: 'fuel-price',
		loadComponent: () => import('./fuel-price-chart/fuel-price-chart.component').then((m) => m.FuelPriceChartComponent),
		resolve: { stops: vehicleStopResolver },
	},
];

export const reportsRoutes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./charts-navigation/charts-navigation.component').then((m) => m.ChartsNavigationComponent),
		title: 'Grafi - Autofueled',
		children: reportsChildRoutes,
	},
];
