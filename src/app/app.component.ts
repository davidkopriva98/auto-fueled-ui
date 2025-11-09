import { registerLocaleData } from '@angular/common';
import sl from '@angular/common/locales/sl';
import { Component, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconRegistry } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import {
	NavigationCancel,
	NavigationEnd,
	NavigationError,
	NavigationStart,
	Router,
	RouterOutlet,
} from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';

import { CookieManagerService } from './services/cookie-manager.service';
import { DeviceSizeService } from './services/device-size.service';
import { NavigationStatusService } from './services/navigation-status.service';
import { TimeoutService } from './services/timeout.service';
import { UserService } from './services/user.service';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
	imports: [RouterOutlet, MatSidenavModule],
})
export class AppComponent implements OnInit {
	title = 'auto-fueled-ui';
	protected deviceSize = inject(DeviceSizeService);
	private authService = inject(AuthService);
	private userService = inject(UserService);
	private cookieService = inject(CookieManagerService);
	private router = inject(Router);
	private navigationStatus = inject(NavigationStatusService);
	private iconRegistry = inject(MatIconRegistry);
	private timeoutService = inject(TimeoutService);

	constructor() {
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

		this.authService.user$.pipe(takeUntilDestroyed()).subscribe((value) => {
			if (value?.email) {
				this.userService.email = value.email;
			}
		});

		this.timeoutService.startTimer();
	}

	ngOnInit(): void {
		registerLocaleData(sl);

		this.cookieService.init();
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
