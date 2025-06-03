import { inject, Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription, timer } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class TimeoutService {
	private router = inject(Router);
	private authService = inject(AuthService);
	private timeout?: Subscription;

	constructor() {
		this.setupNavigationListener();
	}

	startTimer(): void {
		this.stopTimer();
		this.timeout = timer(20 * 60000).subscribe(() => {
			this.authService.logout();
			//this.authService.loginWithRedirect({ appState: { target: window.location.hash.replace('#', '') } });
		});
	}

	stopTimer(): void {
		if (this.timeout) {
			this.timeout.unsubscribe();
			this.timeout = undefined;
		}
	}

	resetTimer(): void {
		this.stopTimer();
		this.startTimer();
	}

	private setupNavigationListener(): void {
		this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
			if (event instanceof NavigationEnd) {
				this.resetTimer();
			}
		});
	}
}
