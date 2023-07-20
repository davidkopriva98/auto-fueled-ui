import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatLineModule } from '@angular/material/core';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';

@Component({
    selector: 'app-edit-part-consumption-bottom-sheet',
    templateUrl: './edit-part-consumption-bottom-sheet.component.html',
    styleUrls: ['./edit-part-consumption-bottom-sheet.component.scss'],
    standalone: true,
    imports: [
        MatListModule,
        RouterLink,
        MatLineModule,
    ],
})
export class EditPartConsumptionBottomSheetComponent {
	constructor(
		private bottomSheetRef: MatBottomSheetRef<EditPartConsumptionBottomSheetComponent>,
		@Inject(MAT_BOTTOM_SHEET_DATA) public data: { consumptionId: number; vehicleId: number }
	) {}

	closeSheet(): void {
		this.bottomSheetRef.dismiss();
	}
}
