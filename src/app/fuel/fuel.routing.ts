import { Routes } from '@angular/router';
import { AllConsumptionsViewComponent } from './views/all-consumptions-view/all-consumptions-view.component';
import { ConsumptionDetailsViewComponent } from './views/consumption-details-view/consumption-details-view.component';
import { AddConsumptionComponent } from './add-consumption/add-consumption.component';
import { AddVehicleStopComponent } from './manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component';
import { EditVehicleStopComponent } from './manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { EditKilometresComponent } from './edit-kilometres/edit-kilometres.component';
import { petrolStationsResolver } from '../petrol-stations/resolvers/petrol-stations.resolver';
import { severityResolver } from '../severity/resolvers/severity.resolver';
import { vehicleResolver } from '../vehicle/resolvers/vehicle.resolver';
import { consumptionResolver } from './resolvers/consumption.resolver';
import { DirectionsMapComponent } from '../map/directions-map/directions-map.component';

//TODO replace with loadComponent
export const fuelRoutesV2: Routes = [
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
		component: AddConsumptionComponent,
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
		component: EditKilometresComponent,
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
		component: EditDrivingDataComponent,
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

export const fuelRoutes: Routes = [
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
