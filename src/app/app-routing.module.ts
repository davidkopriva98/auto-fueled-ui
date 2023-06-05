import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { LoggedOut } from './logged-out/logged-out.component';
import { ConsumptionChartComponent } from './reports/consumption-chart/consumption-chart.component';
import { vehicleSeverityResolver } from './reports/resolvers/vehicle-severity.resolver';
import { vehicleConsumptionResolver } from './reports/resolvers/vehicle-consumption.resolver';
import { FuelPriceChartComponent } from './reports/fuel-price-chart/fuel-price-chart.component';
import { vehicleStopResolver } from './reports/resolvers/vehicle-stop.resolver';

const routes: Routes = [
	{ path: 'logged-out', component: LoggedOut, title: 'Autofueled' },
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
		loadChildren: () => import('./vehicle/vehicle.module').then((m) => m.VehicleModule),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId',
		pathMatch: 'full',
		redirectTo: 'vehicle/:vehicleId/fuel',
	},
	{
		path: 'vehicle/:vehicleId/fuel',
		loadChildren: () => import('./fuel/fuel.module').then((m) => m.FuelModule),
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
		loadChildren: () => import('./tyre/tyre.module').then((m) => m.TyreModule),
		canActivate: [AuthGuard],
	},
	{
		path: 'petrol-station',
		loadChildren: () => import('./petrol-stations/petrol-stations.module').then((m) => m.PetrolStationsModule),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/map',
		loadComponent: () => import('./map/all-stops-map/all-stops-map.component').then((m) => m.AllStopsMapComponent),
		canActivate: [AuthGuard],
		title: 'Zemljevid točenj goriva - Autofueled',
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
				resolve: { severity: vehicleSeverityResolver, consumption: vehicleConsumptionResolver },
			},
			{
				path: 'fuel-price',
				component: FuelPriceChartComponent,
				resolve: { stop: vehicleStopResolver },
			},
		],
	},
	{ path: '**', component: PageNotFoundComponent, title: 'Autofueled' },
];

@NgModule({
	imports: [RouterModule.forRoot(routes, { paramsInheritanceStrategy: 'always', useHash: true })],
	exports: [RouterModule],
})
export class AppRoutingModule {}
