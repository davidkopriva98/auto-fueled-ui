import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, catchError, of, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import { UserProfile } from '../entities/user-profile';

@Injectable({
	providedIn: 'root',
})
export class UserService {
	user?: UserProfile;
	private userSubject = new BehaviorSubject<UserProfile | undefined>(undefined);
	private http = inject(HttpClient);

	constructor() {
		this.userSubject.pipe(takeUntilDestroyed()).subscribe((user) => (this.user = user));
	}

	loadUser() {
		return this.http.get<UserProfile>(`${environment.apiUrl}/me`).pipe(
			tap((user) => this.userSubject.next(user)),
			catchError(() => {
				this.userSubject.next(undefined);
				return of(undefined);
			}),
		);
	}
}
