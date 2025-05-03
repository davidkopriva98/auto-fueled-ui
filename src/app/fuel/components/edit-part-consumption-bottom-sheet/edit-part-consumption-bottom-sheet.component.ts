import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatLineModule } from '@angular/material/core';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { Location } from '@angular/common';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../components/confirm-dialog/confirm-dialog.component';
import { SelectStopToEditDialogComponent } from '../../dialog/select-stop-to-edit-dialog/select-stop-to-edit-dialog.component';

@Component({
	selector: 'app-edit-part-consumption-bottom-sheet',
	templateUrl: './edit-part-consumption-bottom-sheet.component.html',
	styleUrls: ['./edit-part-consumption-bottom-sheet.component.scss'],
	imports: [MatListModule, RouterLink, MatLineModule, MatDialogModule],
})
export class EditPartConsumptionBottomSheetComponent {
	constructor(
		private bottomSheetRef: MatBottomSheetRef<EditPartConsumptionBottomSheetComponent>,
		private location: Location,
		private consumptionApi: ConsumptionRestApiService,
		private dialog: MatDialog,
		@Inject(MAT_BOTTOM_SHEET_DATA) public data: { consumptionId: number; vehicleId: number },
	) {}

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
				this.consumptionApi.deleteConsumption(this.data.vehicleId, this.data.consumptionId).subscribe();
				this.location.back();
			}
		});
	}
}
