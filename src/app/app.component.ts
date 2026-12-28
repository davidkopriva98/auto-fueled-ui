import { registerLocaleData } from '@angular/common';
import sl from '@angular/common/locales/sl';
import { afterRenderEffect, ChangeDetectionStrategy, Component, inject, OnInit, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconRegistry } from '@angular/material/icon';
import { MatSidenavContainer, MatSidenavModule } from '@angular/material/sidenav';
import {
	NavigationCancel,
	NavigationEnd,
	NavigationError,
	NavigationStart,
	Router,
	RouterOutlet,
} from '@angular/router';

import { AfSidenavComponent } from './components/af-sidenav/af-sidenav.component';
import { CookieManagerService } from './services/cookie-manager.service';
import { DeviceSizeService } from './services/device-size.service';
import { NavigationStatusService } from './services/navigation-status.service';
import { UserService } from './services/user.service';
import { ChristmasLightsComponent } from './shared/holiday/christmas-lights/christmas-lights.component';
import { HolidayBottomSnowComponent } from './shared/holiday/holiday-bottom-snow/holiday-bottom-snow.component';
import { AfSidenavService } from './shared/services/af-sidenav.service';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
	imports: [
		RouterOutlet,
		MatSidenavModule,
		AfSidenavComponent,
		ChristmasLightsComponent,
		HolidayBottomSnowComponent,
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
	title = 'auto-fueled-ui';
	protected deviceSize = inject(DeviceSizeService);
	protected sidenavService = inject(AfSidenavService);
	private cookieService = inject(CookieManagerService);
	private router = inject(Router);
	private navigationStatus = inject(NavigationStatusService);
	private iconRegistry = inject(MatIconRegistry);
	private readonly sidenavContainer = viewChild(MatSidenavContainer);
	private userService = inject(UserService);

	constructor() {
		afterRenderEffect(() => {
			this.sidenavService.isOpen();
			this.deviceSize.isMaxMedium();
			this.sidenavContainer()?.updateContentMargins();
		});
		this.iconRegistry.setDefaultFontSetClass('material-symbols-outlined');
		this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
			if (event instanceof NavigationStart) {
				this.navigationStatus.loading.next(true);
			} else if (
				event instanceof NavigationEnd ||
				event instanceof NavigationCancel ||
				event instanceof NavigationError
			) {
				this.navigationStatus.loading.next(false);
			}
		});
	}

	ngOnInit(): void {
		registerLocaleData(sl);

		this.cookieService.init();
		this.userService.loadUser().subscribe();
	}

	/*onAttach(component: unknown): void {
		const uuid = (component as any)['uuid'] as string;
		if (this.cacheProperties.properties.has(uuid)) {
			const prop = this.cacheProperties.properties.get(uuid)!;
			this.navBarProperties.setUpNavBar(prop);
			this.navigationButtonsProperties.setNavigationButtons(prop.mode, prop.vehicleId, prop.forceHide);
		}
	}

	onActivate(componentReference: BaseComponent) {
		componentReference.pagePropertiesOutput.subscribe((properties) => {
			this.cacheProperties.properties.set(componentReference.uuid, properties);
			//console.log(properties);
			this.navBarProperties.setUpNavBar(properties);
			this.navigationButtonsProperties.setNavigationButtons(
				properties.mode,
				properties.vehicleId,
				properties.forceHide,
			);
		});
	}

	onDetach(component: unknown) {}

	onDeactivate(componentReference: BaseComponent) {
		this.cacheProperties.properties.delete(componentReference.uuid);
	}*/
}
