import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-add-stop-consumption-bottom-sheet',
	templateUrl: './add-stop-consumption-bottom-sheet.component.html',
	styleUrls: ['./add-stop-consumption-bottom-sheet.component.scss'],
})
export class AddStopConsumptionBottomSheetComponent {
	constructor(
		public bottomSheetRef: MatBottomSheetRef<AddStopConsumptionBottomSheetComponent>,
		@Inject(MAT_BOTTOM_SHEET_DATA) public data: { id: number; danglingStopsLitres: number }
	) {}
}
