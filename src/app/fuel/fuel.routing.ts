import { Routes } from '@angular/router';

import { petrolStationsResolver } from '../petrol-stations/resolvers/petrol-stations.resolver';
import { severityResolver } from '../severity/resolvers/severity.resolver';
import { vehicleResolver } from '../vehicle/resolvers/vehicle.resolver';
import { consumptionResolver } from './resolvers/consumption.resolver';

export const fuelRoutes: Routes = [
	{
		path: 'fuel',
		loadComponent: () =>
			import('./views/all-consumptions-view/all-consumptions-view.component').then(
				(m) => m.AllConsumptionsViewComponent,
			),
		title: 'Poraba goriva - Autofueled',
		resolve: {
			petrolStations: petrolStationsResolver,
			severities: severityResolver,
			vehicle: vehicleResolver,
		},
		data: {
			title: 'Poraba goriva',
			cache: false,
		},
	},
	{
		path: 'fuel/:consumptionId',
		loadComponent: () =>
			import('./views/consumption-details-view/consumption-details-view.component').then(
				(m) => m.ConsumptionDetailsViewComponent,
			),
		title: 'Podrobnosti porabe - Autofueled',
		resolve: {
			consumption: consumptionResolver,
		},
		data: {
			resetCache: [
				'Dodajanje tankanja - Autofueled',
				'Dodajanje porabe - Autofueled',
				'Uredi tankanje - Autofueled',
				'Urejanje lokacije in načina vožnje',
				'Urejanje lokacije vožnje',
				'Urejanje kilometrov',
			],
			title: 'Podrobnosti porabe',
		},
	},
];

export const createFuelRoutes: Routes = [
	{
		path: 'fuel/full',
		loadComponent: () =>
			import('./views/add-consumption-view/add-consumption-view.component').then((m) => m.AddConsumptionViewComponent),
		title: 'Dodajanje porabe - Autofueled',
		data: {
			cache: false,
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled'],
			title: 'Dodajanje porabe',
		},
	},
	{
		path: 'fuel/partial',
		loadComponent: () =>
			import('./manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component').then(
				(m) => m.AddVehicleStopComponent,
			),
		title: 'Dodajanje tankanja - Autofueled',
		data: {
			cache: false,
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled'],
			title: 'Dodajanje tankanja',
		},
	},
];

export const editFuelRoutes: Routes = [
	{
		path: 'fuel/:consumptionId/distance',
		loadComponent: () =>
			import('./views/edit-kilometres-view/edit-kilometres-view.component').then((m) => m.EditKilometresViewComponent),
		title: 'Urejanje kilometrov',
		resolve: {
			consumption: consumptionResolver,
		},
		data: {
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled', 'Podrobnosti porabe - Autofueled'],
			title: 'Urejanje kilometrov',
		},
	},
	{
		path: 'fuel/:consumptionId/driving',
		loadComponent: () =>
			import('./views/edit-driving-data-view/edit-driving-data-view.component').then(
				(m) => m.EditDrivingDataViewComponent,
			),
		title: 'Urejanje lokacije in načina vožnje',
		resolve: {
			consumption: consumptionResolver,
		},
		data: {
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled', 'Podrobnosti porabe - Autofueled'],
			title: 'Urejanje lokacije in načina vožnje',
		},
	},
	{
		path: 'fuel/:consumptionId/stop/:stopId',
		loadComponent: () =>
			import('./manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component').then(
				(m) => m.EditVehicleStopComponent,
			),
		title: 'Uredi tankanje - Autofueled',
		data: {
			cache: false,
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled', 'Podrobnosti porabe - Autofueled'],
			title: 'Uredi tankanje',
		},
	},
];

export const fuelRoutesOld: Routes = [
	//TODO remove or fix
	{
		path: ':consumptionId/edit/driving/map',
		loadComponent: () =>
			import('../map/views/directions-map/directions-map.component').then((m) => m.DirectionsMapComponent),
		title: 'Urejanje lokacije vožnje',
		data: {
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled'],
			title: 'Urejanje lokacije vožnje',
		},
	},
];
