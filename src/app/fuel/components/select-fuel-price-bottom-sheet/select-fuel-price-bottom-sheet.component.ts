import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { FuelPrice } from '../../../entities/fuel-price';

@Component({
	selector: 'app-select-fuel-price-bottom-sheet',
	templateUrl: './select-fuel-price-bottom-sheet.component.html',
	styleUrls: ['./select-fuel-price-bottom-sheet.component.scss'],
})
export class SelectFuelPriceBottomSheetComponent {
	constructor(
		private _bottomSheetRef: MatBottomSheetRef<SelectFuelPriceBottomSheetComponent>,
		@Inject(MAT_BOTTOM_SHEET_DATA) public data: { prices: FuelPrice[] }
	) {}

	selectPrice(price: number): void {
		this._bottomSheetRef.dismiss(price);
	}
}
