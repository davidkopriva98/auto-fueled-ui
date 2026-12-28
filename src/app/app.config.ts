import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { ApplicationConfig, isDevMode, LOCALE_ID, provideZonelessChangeDetection } from '@angular/core';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { MAT_DIALOG_DEFAULT_OPTIONS } from '@angular/material/dialog';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {
	provideRouter,
	withComponentInputBinding,
	withPreloading,
	withRouterConfig,
} from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import sl from 'date-fns/locale/sl';

import { environment } from '../environments/environment';
import { routes } from './app.routing';
import { timeoutInterceptor } from './shared/interceptors/timeout.interceptor';
import { SelectivePreloadingStrategy } from './shared/strategies/selective-preloading.strategy';

export const appConfig: ApplicationConfig = {
	providers: [
		provideZonelessChangeDetection(),
		provideRouter(
			routes,
			withPreloading(SelectivePreloadingStrategy),
			withRouterConfig({ paramsInheritanceStrategy: 'always' }),
			withComponentInputBinding(),
		),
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
		{
			provide: IMAGE_CONFIG,
			useValue: { placeholderResolution: 50, breakpoints: [64, 128, 256, 384, 480, 640, 828, 1080] },
		},
		{
			provide: IMAGE_LOADER,
			useValue: (config: ImageLoaderConfig) => {
				if (config.loaderParams?.['assets']) {
					return config.src;
				} else {
					const w = config.width ?? 0;
					const h = config.height ?? 0;
					const rs = (config.loaderParams?.['resizeType'] ?? 'fill') as string;

					let url = `${environment.cdnUrl}rs:${rs}:${w}:${h}/q:80/f:webp/plain/${environment.s3Url}${config.src}`;
					if (config.loaderParams?.['version']) {
						url += `?v=${config.loaderParams['version']}`;
					}
					return url;
				}
			},
		},
		provideAnimationsAsync(),
		provideHttpClient(withInterceptors([timeoutInterceptor]), withInterceptorsFromDi()),
		provideServiceWorker('ngsw-worker.js', {
			enabled: !isDevMode(),
			registrationStrategy: 'registerWhenStable:30000',
		}),
	],
};
