import { LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material-module/material.module';
import { ManageVehicleComponent } from './manage-vehicle/manage-vehicle.component';
import { AllVehiclesComponent } from './all-vehicles/all-vehicles.component';
import { AddVehicleComponent } from './manage-vehicle/add-vehicle/add-vehicle.component';
import { EditVehicleComponent } from './manage-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleDetailsComponent } from './vehicle-details/vehicle-details.component';
import { ReactiveFormsModule } from '@angular/forms';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AddVehicleConsumptionComponent } from './add-vehicle-consumption/add-vehicle-consumption.component';
import { VehicleConsumptionComponent } from './vehicle-consumption/vehicle-consumption.component';
import { AddVehicleStopComponent } from './add-vehicle-stop/add-vehicle-stop.component';
import { ConsumptionDetailsComponent } from './consumption-details/consumption-details.component';
import { ComponentsModule } from './components/components.module';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { AuthHttpInterceptor, AuthModule } from '@auth0/auth0-angular';
import { LoggedOut } from './logged-out/logged-out.component';
import { NgOptimizedImage } from '@angular/common';
import { EditVehicleStopsComponent } from './edit-vehicle-stops/edit-vehicle-stops.component';
import { EditStopComponent } from './edit-vehicle-stops/edit-stop/edit-stop.component';
import { EditVehicleConsumptionComponent } from './edit-vehicle-consumption/edit-vehicle-consumption.component';
import { PipesModule } from './pipes/pipes.module';
import { AllStopsMapComponent } from './all-stops-map/all-stops-map.component';

@NgModule({
	declarations: [
		AppComponent,
		ManageVehicleComponent,
		AllVehiclesComponent,
		AddVehicleComponent,
		EditVehicleComponent,
		VehicleDetailsComponent,
		PageNotFoundComponent,
		AddVehicleConsumptionComponent,
		VehicleConsumptionComponent,
		AddVehicleStopComponent,
		ConsumptionDetailsComponent,
		LoggedOut,
		EditVehicleStopsComponent,
		EditStopComponent,
		EditVehicleConsumptionComponent,
		AllStopsMapComponent,
	],
	imports: [
		BrowserModule,
		AppRoutingModule,
		BrowserAnimationsModule,
		ComponentsModule,
		MaterialModule,
		ReactiveFormsModule,
		HttpClientModule,
		MtxDatetimepickerModule,
		MtxDateFnsDatetimeModule,
		MtxLoaderModule,
		AuthModule.forRoot({
			domain: 'dev-q80phasdefrqqaqh.eu.auth0.com',
			clientId: 'np7z2SrBJoNIfpRs8HJUU1V8HVmSMmer',
			authorizationParams: {
				redirect_uri: window.location.origin,
				audience: 'https://dev-q80phasdefrqqaqh.eu.auth0.com/api/v2/',
				scope: 'email',
			},
			httpInterceptor: {
				allowedList: [
					{
						uri: 'http://localhost:7224/api/*',
						allowAnonymous: false,
						tokenOptions: {
							authorizationParams: {
								audience: 'https://dev-q80phasdefrqqaqh.eu.auth0.com/api/v2/',
								scope: 'email',
							},
						},
					},
					{
						uri: 'https://miki-zajcek-autofueled.duckdns.org/api/*',
						allowAnonymous: false,
						tokenOptions: {
							authorizationParams: {
								audience: 'https://dev-q80phasdefrqqaqh.eu.auth0.com/api/v2/',
								scope: 'email',
							},
						},
					},
				],
			},
		}),
		NgOptimizedImage,
		PipesModule,
	],
	exports: [],
	providers: [
		{ provide: HTTP_INTERCEPTORS, useClass: AuthHttpInterceptor, multi: true },
		{ provide: LOCALE_ID, useValue: 'sl-SI' },
	],
	bootstrap: [AppComponent],
})
export class AppModule {}
