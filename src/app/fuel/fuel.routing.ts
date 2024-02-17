import { Routes } from '@angular/router';
import { AllConsumptionComponent } from './all-consumption/all-consumption.component';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { AddConsumptionComponent } from './add-consumption/add-consumption.component';
import { AddVehicleStopComponent } from './manage-vehicle-stop/add-vehicle-stop/add-vehicle-stop.component';
import { EditVehicleStopComponent } from './manage-vehicle-stop/edit-vehicle-stop/edit-vehicle-stop.component';
import { EditDrivingDataComponent } from './edit-driving-data/edit-driving-data.component';
import { EditKilometresComponent } from './edit-kilometres/edit-kilometres.component';
import { SelectStopToEditComponent } from './select-stop-to-edit/select-stop-to-edit.component';
import { petrolStationsResolver } from '../petrol-stations/resolvers/petrol-stations.resolver';
import { severityResolver } from '../severity/resolvers/severity.resolver';
import { vehicleResolver } from '../vehicle/resolvers/vehicle.resolver';
import { consumptionResolver } from './resolvers/consumption.resolver';
import { DirectionsMapComponent } from '../map/directions-map/directions-map.component';

export const fuelRoutes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		component: AllConsumptionComponent,
		title: 'Poraba goriva - Autofueled',
		resolve: {
			petrolStations: petrolStationsResolver,
			severities: severityResolver,
			vehicle: vehicleResolver,
		},
	},
	{
		path: ':consumptionId',
		component: ConsumptionDetailsComponent,
		canActivate: [AuthGuard],
		title: 'Podrobnosti porabe - Autofueled',
		resolve: {
			consumption: consumptionResolver,
		},
	},
	{
		path: 'add/full',
		component: AddConsumptionComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje porabe - Autofueled',
		data: {
			cache: true,
		},
	},
	{
		path: 'add/partial',
		component: AddVehicleStopComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje tankanja - Autofueled',
		data: {
			cache: true,
		},
	},
	{
		path: ':consumptionId/edit/stop/:stopId',
		component: EditVehicleStopComponent,
		canActivate: [AuthGuard],
		title: 'Uredi tankanje - Autofueled',
		data: {
			cache: true,
		},
	},
	{
		path: ':consumptionId/edit/driving',
		component: EditDrivingDataComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje lokacije in načina vožnje',
		resolve: {
			consumption: consumptionResolver,
		},
	},
	{
		path: ':consumptionId/edit/driving/map',
		component: DirectionsMapComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje lokacije vožnje',
	},
	{
		path: ':consumptionId/edit/distance',
		component: EditKilometresComponent,
		title: 'Urejanje kilometrov',
		canActivate: [AuthGuard],
		resolve: {
			consumption: consumptionResolver,
		},
	},
	{
		path: ':consumptionId/edit/stop',
		component: SelectStopToEditComponent,
		title: 'Izberi tankanje',
		canActivate: [AuthGuard],
	},
];
