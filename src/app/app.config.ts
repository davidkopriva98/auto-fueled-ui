import { ApplicationConfig, importProvidersFrom, inject, LOCALE_ID, provideAppInitializer } from '@angular/core';
import {
	PreloadAllModules,
	provideRouter,
	RouteReuseStrategy,
	withComponentInputBinding,
	withHashLocation,
	withPreloading,
	withRouterConfig,
} from '@angular/router';
import { routes } from './app.routing';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { AuthHttpInterceptor, AuthService, provideAuth0 } from '@auth0/auth0-angular';
import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig, NgOptimizedImage } from '@angular/common';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { sl } from 'date-fns/locale';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MAT_DIALOG_DEFAULT_OPTIONS } from '@angular/material/dialog';
import { checkAuthStateV2 } from './helpers/check-auth-state.helper';
import { CacheRouteReuseStrategy } from './cache-route-reuse.strategy';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
	providers: [
		provideRouter(
			routes,
			withHashLocation(),
			withPreloading(PreloadAllModules),
			withRouterConfig({ paramsInheritanceStrategy: 'always' }),
			withComponentInputBinding(),
		),
		importProvidersFrom(
			BrowserModule,
			ReactiveFormsModule,
			MtxDatetimepickerModule,
			MtxDateFnsDatetimeModule,
			MtxLoaderModule,
			/*AuthModule.forRoot({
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
							uri: 'http://localhost:7224/api/!*',
							allowAnonymous: false,
							tokenOptions: {
								authorizationParams: {
									audience: 'https://dev-q80phasdefrqqaqh.eu.auth0.com/api/v2/',
									scope: 'email',
								},
							},
						},
						{
							uri: 'https://autofueled.xyz/api/!*',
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
			}),*/
			NgOptimizedImage,
		),
		{ provide: HTTP_INTERCEPTORS, useClass: AuthHttpInterceptor, multi: true },
		provideAuth0({
			domain: 'dev-q80phasdefrqqaqh.eu.auth0.com',
			clientId: 'np7z2SrBJoNIfpRs8HJUU1V8HVmSMmer',
			authorizationParams: {
				redirect_uri: window.location.origin,
				audience: 'https://dev-q80phasdefrqqaqh.eu.auth0.com/api/v2/',
				scope: 'email',
			},
			useRefreshTokens: true,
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
						uri: 'https://autofueled.xyz/api/*',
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
		provideAppInitializer(() => {
			return checkAuthStateV2(inject(AuthService));
		}),
		{ provide: LOCALE_ID, useValue: 'sl-SI' },
		{
			provide: MAT_DATE_LOCALE,
			useValue: sl,
		},
		{ provide: MAT_SNACK_BAR_DEFAULT_OPTIONS, useValue: { duration: 4000 } },
		{
			provide: MAT_DIALOG_DEFAULT_OPTIONS,
			useValue: {
				disableClose: true,
				restoreFocus: false,
				autoFocus: 'dialog',
				closeOnNavigation: true,
				panelClass: 'af-dialog-panel',
			},
		},
		{ provide: IMAGE_CONFIG, useValue: { placeholderResolution: 50 } },
		{
			provide: IMAGE_LOADER,
			useValue: (config: ImageLoaderConfig) => {
				if (config.loaderParams?.['assets']) {
					return config.src;
				} else {
					let url = environment.cdnUrl;
					if (config.width) {
						url += `w_${config.width}/`;
					} else {
						url += `q_100/`;
					}
					url += `${environment.filesUrl}${config.src}`;
					return url;
				}
			},
		},
		{ provide: RouteReuseStrategy, useClass: CacheRouteReuseStrategy },
		provideAnimations(),
		provideHttpClient(withInterceptorsFromDi()),
	],
};
