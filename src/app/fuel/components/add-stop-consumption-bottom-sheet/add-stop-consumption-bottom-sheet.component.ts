import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { RouterLink } from '@angular/router';
import { MatLineModule } from '@angular/material/core';
import { DecimalPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import { ConnectTripDialogComponent } from '../../../trips/dialogs/connect-trip-dialog/connect-trip-dialog.component';
import { CreateTripComponent } from '../../../trips/dialogs/create-edit-trip/create-trip/create-trip.component';
import { take } from 'rxjs';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';

@Component({
	selector: 'app-add-stop-consumption-bottom-sheet',
	templateUrl: './add-stop-consumption-bottom-sheet.component.html',
	styleUrls: ['./add-stop-consumption-bottom-sheet.component.scss'],
	imports: [MatListModule, MatLineModule, RouterLink, DecimalPipe, MatIcon],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddStopConsumptionBottomSheetComponent {
	public bottomSheetRef = inject<MatBottomSheetRef<AddStopConsumptionBottomSheetComponent>>(MatBottomSheetRef);
	public data = inject<{ id: number; danglingStopsLitres: number }>(MAT_BOTTOM_SHEET_DATA);
	showAdvancedTripOptions = signal(false);

	private afDialog = inject(AfDialogService);

	openConnectTripDialog(): void {
		const dialogRef = this.afDialog.openDialog(
			ConnectTripDialogComponent,
			{
				data: { vehicleId: this.data.id },
			},
			DesiredDialogWidth.NINETY_FIVE,
		);
		dialogRef
			.afterOpened()
			.pipe(take(1))
			.subscribe(() => this.bottomSheetRef.dismiss());
	}

	openCreateNewTripDialog(): void {
		this.afDialog
			.openDialog(
				CreateTripComponent,
				{ data: { allowTemporary: true, vehicleId: this.data.id } },
				DesiredDialogWidth.EIGHTY,
			)
			.afterOpened()
			.pipe(take(1))
			.subscribe(() => {
				this.bottomSheetRef.dismiss();
			});
	}
}
