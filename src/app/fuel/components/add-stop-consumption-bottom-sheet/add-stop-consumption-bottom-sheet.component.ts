import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatLineModule } from '@angular/material/core';
import { MatIcon } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { take } from 'rxjs';

import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { ConnectTripDialogComponent } from '../../../trips/dialogs/connect-trip-dialog/connect-trip-dialog.component';
import { CreateTripComponent } from '../../../trips/dialogs/create-edit-trip/create-trip/create-trip.component';

@Component({
	selector: 'app-add-stop-consumption-bottom-sheet',
	templateUrl: './add-stop-consumption-bottom-sheet.component.html',
	styleUrls: ['./add-stop-consumption-bottom-sheet.component.scss'],
	imports: [MatListModule, MatLineModule, RouterLink, MatIcon],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddStopConsumptionBottomSheetComponent {
	public bottomSheetRef = inject<MatBottomSheetRef<AddStopConsumptionBottomSheetComponent>>(MatBottomSheetRef);
	public data = inject<{ id: number }>(MAT_BOTTOM_SHEET_DATA);
	readonly showAdvancedTripOptions = signal(false);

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
