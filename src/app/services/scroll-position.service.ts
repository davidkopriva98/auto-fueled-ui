import { Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class ScrollPositionService {
	private _consumptionScrollPosition = new Map<number, number>();

	get consumptionScrollPosition(): Map<number, number> {
		return this._consumptionScrollPosition;
	}

	private _consumptionPagePosition = new Map<number, number>();

	get consumptionPagePosition(): Map<number, number> {
		return this._consumptionPagePosition;
	}
}
