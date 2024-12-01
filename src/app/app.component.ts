import { Component, effect, inject, OnInit, signal, viewChild } from '@angular/core';
import { AuthService, AuthState } from '@auth0/auth0-angular';
import { UserService } from './services/user.service';
import { CookieManagerService } from './services/cookie-manager.service';
import {
	NavigationCancel,
	NavigationEnd,
	NavigationError,
	NavigationStart,
	Router,
	RouterOutlet,
} from '@angular/router';
import { NavigationStatusService } from './services/navigation-status.service';
import sl from '@angular/common/locales/sl';
import { registerLocaleData } from '@angular/common';
import { MatIconRegistry } from '@angular/material/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavBarPropertiesService } from './services/nav-bar-properties.service';
import { AllAppsComponent } from './components/all-apps/all-apps.component';
import { BottomAllAppsButtonComponent } from './components/bottom-all-apps-button/bottom-all-apps-button.component';
import { MatDrawer, MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { DeviceSizeService } from './services/device-size.service';
import { NavigationButtonsPropertiesService } from './services/navigation-buttons-properties.service';
import { CachePropertiesService } from './services/cache-properties.service';
import { BaseComponent } from './helpers/base-component';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
	standalone: true,
	imports: [RouterOutlet, AllAppsComponent, BottomAllAppsButtonComponent, MatSidenavModule, NavBarComponent],
})
export class AppComponent implements OnInit {
	title = 'auto-fueled-ui';
	protected openedSidenav = signal(false);
	protected deviceSize = inject(DeviceSizeService);
	protected navigationButtonsProperties = inject(NavigationButtonsPropertiesService);
	protected navBarProperties = inject(NavBarPropertiesService);
	protected drawer = viewChild<MatDrawer>('drawer');
	private navBar = inject(NavBarPropertiesService);
	private authService = inject(AuthService);
	private userService = inject(UserService);
	private cookieService = inject(CookieManagerService);
	private router = inject(Router);
	private navigationStatus = inject(NavigationStatusService);
	private iconRegistry = inject(MatIconRegistry);
	private cacheProperties = inject(CachePropertiesService);
	private authState = inject(AuthState);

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

		effect(
			() => {
				this.openedSidenav.set(!this.deviceSize.isMediumScreen() && !this.deviceSize.isSmallScreen());
			},
			{ allowSignalWrites: true },
		);

		effect(
			() => {
				this.navBar.reset();
				this.navBar.drawer.set(this.drawer());
			},
			{ allowSignalWrites: true },
		);

		this.authService.user$.pipe(takeUntilDestroyed()).subscribe((value) => {
			if (value?.email) {
				this.userService.email = value.email;
			}
		});
	}

	ngOnInit(): void {
		registerLocaleData(sl);

		this.cookieService.init();
	}

	onAttach(component: unknown): void {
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
	}
}
