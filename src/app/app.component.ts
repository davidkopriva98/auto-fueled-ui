import { Component, OnInit } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { UserService } from './services/user.service';
import { CookieManagerService } from './services/cookie-manager.service';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
	title = 'auto-fueled-ui';

	constructor(
		private authService: AuthService,
		private userService: UserService,
		private cookieService: CookieManagerService
	) {}

	ngOnInit(): void {
		this.authService.user$.subscribe((value) => {
			if (value?.email) {
				this.userService.email = value.email;
			}
		});
		this.cookieService.init();
	}
}
