import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { DefaultSortService } from './default-sort.service';

@Injectable({
	providedIn: 'root',
})
export class CookieManagerService {
	constructor(
		private cookie: CookieService,
		private defaultSort: DefaultSortService,
	) {}

	private _favouriteVehicles: Set<number> = new Set<number>();

	get favouriteVehicles(): Set<number> {
		return this._favouriteVehicles;
	}

	private _sortConsumptionAscending: boolean = false;

	get sortConsumptionAscending(): boolean {
		return this._sortConsumptionAscending;
	}

	set sortConsumptionAscending(value: boolean) {
		this._sortConsumptionAscending = value;
		if (value) {
			this.defaultSort.defaultSort.set('ASCENDING');
			this.cookie.set('sortConsumptionAscending', 'true', 90);
		} else {
			this.defaultSort.defaultSort.set('DESCENDING');
			this.cookie.delete('sortConsumptionAscending');
		}
	}

	addVehicleToFavourite(id: number): void {
		this._favouriteVehicles.add(id);
		this.addVehiclesToCookie();
	}

	removeVehicleFromFavourite(id: number): void {
		this._favouriteVehicles.delete(id);
		this.addVehiclesToCookie();
	}

	init(): void {
		if (this.cookie.check('favouriteVehicles')) {
			this._favouriteVehicles = new Set<number>(
				this.cookie
					.get('favouriteVehicles')
					.split(';')
					.map((value) => Number.parseInt(value)),
			);
		}
		this.sortConsumptionAscending = this.cookie.check('sortConsumptionAscending');
		this.addVehiclesToCookie();
	}

	private addVehiclesToCookie(): void {
		if (this._favouriteVehicles.size === 0) {
			this.cookie.delete('favouriteVehicles');
		} else {
			this.cookie.set('favouriteVehicles', [...this.favouriteVehicles].join(';'), 90);
		}
	}
}
