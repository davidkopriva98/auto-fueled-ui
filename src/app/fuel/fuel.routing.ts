import { Routes } from '@angular/router';
import { AllConsumptionsViewComponent } from './views/all-consumptions-view/all-consumptions-view.component';
import { ConsumptionDetailsViewComponent } from './views/consumption-details-view/consumption-details-view.component';
import { AddConsumptionViewComponent } from './views/add-consumption-view/add-consumption-view.component';
import { AddVehicleStopComponent } from './manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component';
import { EditVehicleStopComponent } from './manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component';
import { EditDrivingDataViewComponent } from './views/edit-driving-data-view/edit-driving-data-view.component';
import { EditKilometresViewComponent } from './views/edit-kilometres-view/edit-kilometres-view.component';
import { petrolStationsResolver } from '../petrol-stations/resolvers/petrol-stations.resolver';
import { severityResolver } from '../severity/resolvers/severity.resolver';
import { vehicleResolver } from '../vehicle/resolvers/vehicle.resolver';
import { consumptionResolver } from './resolvers/consumption.resolver';
import { DirectionsMapComponent } from '../map/directions-map/directions-map.component';

//TODO replace with loadComponent
export const fuelRoutes: Routes = [
	{
		path: 'fuel',
		component: AllConsumptionsViewComponent,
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
		component: ConsumptionDetailsViewComponent,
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
		component: AddConsumptionViewComponent,
		title: 'Dodajanje porabe - Autofueled',
		data: {
			cache: false,
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled'],
			title: 'Dodajanje porabe',
		},
	},
	{
		path: 'fuel/partial',
		component: AddVehicleStopComponent,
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
		component: EditKilometresViewComponent,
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
		component: EditDrivingDataViewComponent,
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
		component: EditVehicleStopComponent,
		title: 'Uredi tankanje - Autofueled',
		data: {
			cache: true,
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled', 'Podrobnosti porabe - Autofueled'],
			title: 'Uredi tankanje',
		},
	},
];

export const fuelRoutesOld: Routes = [
	//TODO remove or fix
	{
		path: ':consumptionId/edit/driving/map',
		component: DirectionsMapComponent,
		title: 'Urejanje lokacije vožnje',
		data: {
			resetCache: ['Poraba goriva - Autofueled', 'Statistika vozila - Autofueled'],
			title: 'Urejanje lokacije vožnje',
		},
	},
];
