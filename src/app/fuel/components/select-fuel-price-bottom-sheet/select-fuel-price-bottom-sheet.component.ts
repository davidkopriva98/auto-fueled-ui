import { Component, inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatLineModule } from '@angular/material/core';
import { MatListModule } from '@angular/material/list';

import { FuelPrice } from '../../../entities/fuel-price';

@Component({
	selector: 'app-select-fuel-price-bottom-sheet',
	templateUrl: './select-fuel-price-bottom-sheet.component.html',
	styleUrls: ['./select-fuel-price-bottom-sheet.component.scss'],
	imports: [MatListModule, MatLineModule],
})
export class SelectFuelPriceBottomSheetComponent {
	private _bottomSheetRef = inject<MatBottomSheetRef<SelectFuelPriceBottomSheetComponent>>(MatBottomSheetRef);
	data = inject<{
    prices: FuelPrice[];
}>(MAT_BOTTOM_SHEET_DATA);


	selectPrice(price: number): void {
		this._bottomSheetRef.dismiss(price);
	}
}
