import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { RouterLink } from '@angular/router';
import { MatLineModule } from '@angular/material/core';
import { DecimalPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';

@Component({
	selector: 'app-add-stop-consumption-bottom-sheet',
	templateUrl: './add-stop-consumption-bottom-sheet.component.html',
	styleUrls: ['./add-stop-consumption-bottom-sheet.component.scss'],
	standalone: true,
	imports: [MatListModule, MatLineModule, RouterLink, DecimalPipe],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddStopConsumptionBottomSheetComponent {
	public bottomSheetRef = inject<MatBottomSheetRef<AddStopConsumptionBottomSheetComponent>>(MatBottomSheetRef);
	public data = inject<{ id: number; danglingStopsLitres: number }>(MAT_BOTTOM_SHEET_DATA);
}
