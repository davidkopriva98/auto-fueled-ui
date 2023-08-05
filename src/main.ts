import { AppComponent } from './app/app.component';
import { NgOptimizedImage } from '@angular/common';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { ReactiveFormsModule } from '@angular/forms';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app/app.routing';
import { bootstrapApplication, BrowserModule } from '@angular/platform-browser';
import { importProvidersFrom, LOCALE_ID } from '@angular/core';
import { AuthHttpInterceptor, AuthModule } from '@auth0/auth0-angular';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withHashLocation, withRouterConfig } from '@angular/router';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { sl } from 'date-fns/locale';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';

bootstrapApplication(AppComponent, {
	providers: [
		provideRouter(
			routes,
			withHashLocation(),
			withRouterConfig({ paramsInheritanceStrategy: 'always' }),
			withComponentInputBinding()
		),
		importProvidersFrom(
			BrowserModule,
			ReactiveFormsModule,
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
			NgOptimizedImage
		),
		{ provide: HTTP_INTERCEPTORS, useClass: AuthHttpInterceptor, multi: true },
		{ provide: LOCALE_ID, useValue: 'sl-SI' },
		{
			provide: MAT_DATE_LOCALE,
			useValue: sl,
		},
		{ provide: MAT_SNACK_BAR_DEFAULT_OPTIONS, useValue: { duration: 4000 } },
		provideAnimations(),
		provideHttpClient(withInterceptorsFromDi()),
	],
}).catch((err) => console.error(err));
