import { Component, OnInit } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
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

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
	standalone: true,
	imports: [RouterOutlet],
})
export class AppComponent implements OnInit {
	title = 'auto-fueled-ui';

	constructor(
		private authService: AuthService,
		private userService: UserService,
		private cookieService: CookieManagerService,
		private router: Router,
		private navigationStatus: NavigationStatusService,
		private iconRegistry: MatIconRegistry
	) {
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

		this.authService.user$.subscribe((value) => {
			if (value?.email) {
				this.userService.email = value.email;
			}
		});
		this.cookieService.init();
	}
}
