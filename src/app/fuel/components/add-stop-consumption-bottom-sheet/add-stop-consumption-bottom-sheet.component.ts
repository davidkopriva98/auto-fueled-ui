import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { RouterLink } from '@angular/router';
import { MatLineModule } from '@angular/material/core';
import { DecimalPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { ConnectTripDialogComponent } from '../../../trips/dialogs/connect-trip-dialog/connect-trip-dialog.component';

@Component({
	selector: 'app-add-stop-consumption-bottom-sheet',
	templateUrl: './add-stop-consumption-bottom-sheet.component.html',
	styleUrls: ['./add-stop-consumption-bottom-sheet.component.scss'],
	standalone: true,
	imports: [MatListModule, MatLineModule, RouterLink, DecimalPipe, MatIcon],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddStopConsumptionBottomSheetComponent {
	public bottomSheetRef = inject<MatBottomSheetRef<AddStopConsumptionBottomSheetComponent>>(MatBottomSheetRef);
	public data = inject<{ id: number; danglingStopsLitres: number }>(MAT_BOTTOM_SHEET_DATA);
	showAdvancedTripOptions = signal(false);

	private dialog = inject(MatDialog);

	openConnectTripDialog(): void {
		const dialogRef = this.dialog.open(ConnectTripDialogComponent, {
			maxWidth: '95vw',
			maxHeight: '95vh',
			data: { vehicleId: this.data.id },
		});
		dialogRef.afterOpened().subscribe(() => this.bottomSheetRef.dismiss());
	}
}
