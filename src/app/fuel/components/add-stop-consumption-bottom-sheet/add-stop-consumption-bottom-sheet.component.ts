import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { RouterLink } from '@angular/router';
import { MatLineModule } from '@angular/material/core';
import { NgIf, DecimalPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';

@Component({
    selector: 'app-add-stop-consumption-bottom-sheet',
    templateUrl: './add-stop-consumption-bottom-sheet.component.html',
    styleUrls: ['./add-stop-consumption-bottom-sheet.component.scss'],
    standalone: true,
    imports: [
        MatListModule,
        NgIf,
        MatLineModule,
        RouterLink,
        DecimalPipe,
    ],
})
export class AddStopConsumptionBottomSheetComponent {
	constructor(
		public bottomSheetRef: MatBottomSheetRef<AddStopConsumptionBottomSheetComponent>,
		@Inject(MAT_BOTTOM_SHEET_DATA) public data: { id: number; danglingStopsLitres: number }
	) {}
}
