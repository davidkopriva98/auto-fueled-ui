import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatLineModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';

import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog.component';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { SelectStopToEditDialogComponent } from '../../dialog/select-stop-to-edit-dialog/select-stop-to-edit-dialog.component';

@Component({
	selector: 'app-edit-part-consumption-bottom-sheet',
	templateUrl: './edit-part-consumption-bottom-sheet.component.html',
	styleUrls: ['./edit-part-consumption-bottom-sheet.component.scss'],
	imports: [MatListModule, RouterLink, MatLineModule, MatDialogModule, MatSnackBarModule],
})
export class EditPartConsumptionBottomSheetComponent {
	private bottomSheetRef = inject<MatBottomSheetRef<EditPartConsumptionBottomSheetComponent>>(MatBottomSheetRef);
	private location = inject(Location);
	private consumptionApi = inject(ConsumptionRestApiService);
	private dialog = inject(MatDialog);
	private snackbar = inject(MatSnackBar);
	data = inject<{
		consumptionId: number;
		vehicleId: number;
	}>(MAT_BOTTOM_SHEET_DATA);

	closeSheet(): void {
		this.bottomSheetRef.dismiss();
	}

	selectStopToEdit(): void {
		this.closeSheet();
		this.dialog.open(SelectStopToEditDialogComponent, {
			maxHeight: '80vh',
			data: { vehicleId: this.data.vehicleId, consumptionId: this.data.consumptionId },
			closeOnNavigation: true,
		});
	}

	deleteConsumption(): void {
		const dialogEntity = this.dialog.open(ConfirmDialogComponent, {
			closeOnNavigation: true,
			disableClose: true,
			hasBackdrop: true,
		});
		//takeUntilDestroy is omitted here by design
		dialogEntity.afterOpened().subscribe(() => {
			this.closeSheet();
		});
		dialogEntity.afterClosed().subscribe((result) => {
			if (result === true) {
				this.consumptionApi.deleteConsumption(this.data.vehicleId, this.data.consumptionId).subscribe({
					next: () => {
						this.snackbar.open('Točenje uspešno izbrisano.', 'OK');
						this.location.back();
					},
					error: (err) => {
						this.snackbar.open('Napaka pri brisanju točenja.', 'OK');
						console.error('Error while deleting consumption', err);
					},
				});
			}
		});
	}
}
