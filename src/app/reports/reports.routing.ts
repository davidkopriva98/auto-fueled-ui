import { Routes } from '@angular/router';
import { ConsumptionChartComponent } from './consumption-chart/consumption-chart.component';
import { vehicleSeverityResolver } from './resolvers/vehicle-severity.resolver';
import { vehicleConsumptionResolver } from './resolvers/vehicle-consumption.resolver';
import { FuelPriceChartComponent } from './fuel-price-chart/fuel-price-chart.component';
import { vehicleStopResolver } from './resolvers/vehicle-stop.resolver';

export const reportsChildRoutes: Routes = [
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
];
