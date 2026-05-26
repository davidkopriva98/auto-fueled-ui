import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig, NgOptimizedImage } from '@angular/common';
import { provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import {
	ApplicationConfig,
	importProvidersFrom,
	inject,
	isDevMode,
	LOCALE_ID,
	provideAppInitializer,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { MAT_DIALOG_DEFAULT_OPTIONS } from '@angular/material/dialog';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import {
	PreloadAllModules,
	provideRouter,
	withComponentInputBinding,
	withHashLocation,
	withPreloading,
	withRouterConfig,
} from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MtxDateFnsDatetimeModule } from '@ng-matero/extensions-date-fns-adapter';
import { sl } from 'date-fns/locale';
import { forkJoin } from 'rxjs';

import { environment } from '../environments/environment';
import { routes } from './app.routing';
import { UserService } from './services/user.service';
import { timeoutInterceptor } from './shared/interceptors/timeout.interceptor';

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
			NgOptimizedImage,
		),
		provideAppInitializer(() => {
			const userResult = inject(UserService).loadUser();
			//const prResult = inject(PetrolStationsStateService).prefetchPetrolStations();
			return forkJoin([userResult /*, prResult*/]);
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
					const w = config.width ?? 0;
					const h = config.height ?? 0;
					const rs = (config.loaderParams?.['resizeType'] ?? 'fill') as string;

					let url = `${environment.cdnUrl}rs:${rs}:${w}:${h}/plain/${environment.s3Url}${config.src}`;
					if (config.loaderParams?.['version']) {
						url += `?v=${config.loaderParams['version']}`;
					}
					return url;
				}
			},
		},
		provideAnimations(),
		provideHttpClient(withInterceptors([timeoutInterceptor]), withInterceptorsFromDi()),
		provideServiceWorker('ngsw-worker.js', {
			enabled: !isDevMode(),
			registrationStrategy: 'registerWhenStable:30000',
		}),
	],
};
