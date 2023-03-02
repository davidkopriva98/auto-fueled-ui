import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { VehicleConsumptionComponent } from './vehicle-consumption/vehicle-consumption.component';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { LoggedOut } from './logged-out/logged-out.component';
import { AddVehicleStopComponent } from './add-vehicle-stop/add-vehicle-stop.component';
import { EditVehicleStopsComponent } from './edit-vehicle-stops/edit-vehicle-stops.component';
import { AddVehicleConsumptionComponent } from './add-vehicle-consumption/add-vehicle-consumption.component';
import { EditVehicleConsumptionComponent } from './edit-vehicle-consumption/edit-vehicle-consumption.component';
import { AllStopsMapComponent } from './all-stops-map/all-stops-map.component';
import { PetrolStationsResolver } from './resolvers/petrol-stations.resolver';

const routes: Routes = [
	{ path: 'logged-out', component: LoggedOut, title: 'Autofueled' },
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{ path: 'vehicle', component: AllVehiclesComponent, canActivate: [AuthGuard], title: 'Vozila - Autofueled' },
	{
		path: 'vehicle/add',
		component: AddVehicleComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje vozila - Autofueled',
	},
	{
		path: 'vehicle/:vehicleId/edit',
		component: EditVehicleComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje vozila - Autofueled',
	},
	{
		path: 'vehicle/:vehicleId/severity',
		canActivate: [AuthGuard],
		loadChildren: () => import('./severity/vehicle-severity.module').then((m) => m.VehicleSeverityModule),
	},
	{
		path: 'vehicle/:vehicleId',
		component: VehicleDetailsComponent,
		canActivate: [AuthGuard],
		children: [
			{ path: '', pathMatch: 'full', redirectTo: 'fuel' },
			{
				path: 'fuel',
				pathMatch: 'full',
				component: VehicleConsumptionComponent,
				canActivate: [AuthGuard],
				title: 'Poraba - Autofueled',
				resolve: {
					petrolStations: PetrolStationsResolver,
				},
			},
			{
				path: 'map',
				pathMatch: 'full',
				component: AllStopsMapComponent,
				canActivate: [AuthGuard],
				title: 'Zemljevid točenj goriva - Autofueled',
			},
		],
	},
	{
		path: 'vehicle/:vehicleId/fuel/add/full',
		component: AddVehicleConsumptionComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje porabe - Autofueled',
	},
	{
		path: 'vehicle/:vehicleId/fuel/add/partial',
		component: AddVehicleStopComponent,
		canActivate: [AuthGuard],
		title: 'Dodajanje tankanja - Autofueled',
	},
	{
		path: 'vehicle/:vehicleId/fuel/:consumptionId/edit/stops',
		component: EditVehicleStopsComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje tankanja - Autofueled',
	},
	{
		path: 'vehicle/:vehicleId/fuel/:consumptionId/edit/consumption',
		component: EditVehicleConsumptionComponent,
		canActivate: [AuthGuard],
		title: 'Urejanje tankanja - Autofueled',
	},
	{
		path: 'vehicle/:vehicleId/fuel/:consumptionId',
		component: ConsumptionDetailsComponent,
		canActivate: [AuthGuard],
		title: 'Podrobnosti porabe - Autofueled',
	},
	{
		path: 'petrol-station',
		loadChildren: () => import('./petrol-stations/petrol-stations.module').then((m) => m.PetrolStationsModule),
		canActivate: [AuthGuard],
	},
	{ path: '**', component: PageNotFoundComponent, title: 'Autofueled' },
];

@NgModule({
	imports: [RouterModule.forRoot(routes, { paramsInheritanceStrategy: 'always', useHash: true })],
	exports: [RouterModule],
})
export class AppRoutingModule {}
