import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { ActivatedRoute } from '@angular/router';

@Component({
	selector: 'app-vehicle-bottom-sheet',
	templateUrl: './vehicle-bottom-sheet.component.html',
	styleUrls: ['./vehicle-bottom-sheet.component.scss'],
})
export class VehicleBottomSheetComponent {
	constructor(
		private route: ActivatedRoute,
		private _bottomSheetRef: MatBottomSheetRef<VehicleBottomSheetComponent>,
		@Inject(MAT_BOTTOM_SHEET_DATA) public data: { id: number }
	) {}

	clickButton(event: MouseEvent): void {
		this._bottomSheetRef.dismiss();
		event.preventDefault();
	}

	deleteVehicle(event: MouseEvent): void {
		this.clickButton(event);
		//todo show dialog yes no
	}
}
