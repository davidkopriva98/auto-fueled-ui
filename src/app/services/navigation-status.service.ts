import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class NavigationStatusService {
	private _loading = new BehaviorSubject(false);

	get loading(): BehaviorSubject<boolean> {
		return this._loading;
	}
}
