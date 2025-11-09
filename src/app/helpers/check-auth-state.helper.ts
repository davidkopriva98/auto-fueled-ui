import { AuthService } from '@auth0/auth0-angular';
import { firstValueFrom } from 'rxjs';

export async function checkAuthStateV2(authService: AuthService) {
	let state = await firstValueFrom(authService.isAuthenticated$);
	if (!state) {
		//Try to update access token before fully reloading
		authService.getAccessTokenWithPopup();
	}
	state = await firstValueFrom(authService.isAuthenticated$);
	if (!state) {
		// Without this, on f5, page is redirected to '/'
		authService.loginWithRedirect({ appState: { target: window.location.hash.replace('#', '') } });
		// eslint-disable-next-line @typescript-eslint/prefer-promise-reject-errors -- by design
		return Promise.reject(false);
	} else {
		return Promise.resolve(true);
	}
}
