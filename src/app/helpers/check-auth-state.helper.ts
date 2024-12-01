import { AuthService } from '@auth0/auth0-angular';
import { firstValueFrom } from 'rxjs';

export function checkAuthState(authService: AuthService) {
	return async () => {
		const state = await firstValueFrom(authService.isAuthenticated$);
		if (!state) {
			authService.loginWithRedirect();
			return Promise.reject();
		} else {
			return Promise.resolve();
		}
	};
}
