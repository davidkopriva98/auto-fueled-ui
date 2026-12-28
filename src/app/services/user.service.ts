import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, shareReplay, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import { UserProfile } from '../entities/user-profile';

@Injectable({
	providedIn: 'root',
})
export class UserService {
	private readonly _user = signal<UserProfile | undefined>(undefined);
	readonly userProfile = this._user.asReadonly();
	private http = inject(HttpClient);
	private inFlight$?: Observable<UserProfile | undefined>;

	get user(): UserProfile | undefined {
		return this._user();
	}

	get userEmail(): string {
		return this._user()?.email ?? '';
	}

	loadUser(): Observable<UserProfile | undefined> {
		if (!this.inFlight$) {
			this.inFlight$ = this.http.get<UserProfile>(`${environment.apiUrl}/me`).pipe(
				tap((user) => this._user.set(user)),
				catchError(() => {
					this._user.set(undefined);
					this.inFlight$ = undefined;
					return of(undefined);
				}),
				shareReplay(1),
			);
		}
		return this.inFlight$;
	}
}
