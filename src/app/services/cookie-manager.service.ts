import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
	providedIn: 'root',
})
export class CookieManagerService {
	constructor(private cookie: CookieService) {}

	private _favouriteVehicles: Set<number> = new Set<number>();

	get favouriteVehicles(): Set<number> {
		return this._favouriteVehicles;
	}

	addVehicleToFavourite(id: number): void {
		this._favouriteVehicles.add(id);
		this.cookie.set('favouriteVehicles', [...this.favouriteVehicles].join(';'), 60);
	}

	removeVehicleFromFavourite(id: number): void {
		this._favouriteVehicles.delete(id);
		if (this._favouriteVehicles.size === 0) {
			this.cookie.delete('favouriteVehicles');
		} else {
			this.cookie.set('favouriteVehicles', [...this.favouriteVehicles].join(';'), 60);
		}
	}

	init(): void {
		if (this.cookie.check('favouriteVehicles')) {
			this._favouriteVehicles = new Set<number>(
				this.cookie
					.get('favouriteVehicles')
					.split(';')
					.map((value) => Number.parseInt(value))
			);
		}
	}
}
