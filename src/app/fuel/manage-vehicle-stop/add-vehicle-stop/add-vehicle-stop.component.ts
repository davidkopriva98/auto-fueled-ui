import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLoadingOverlayComponent } from '../../../shared/components/af-loading-overlay/af-loading-overlay.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { InputLitresComponent } from '../../components/input-litres/input-litres.component';
import { InputLocationComponent } from '../../components/input-location/input-location.component';
import { applyReceiptDraftToControls, readReceiptDraftFromNavigation } from '../../helpers/receipt-draft';
import { ManageVehicleStopComponent } from '../manage-vehicle-stop.component';

@Component({
	selector: 'app-add-vehicle-stop',
	templateUrl: '../manage-vehicle-stop.component.html',
	styleUrls: ['../manage-vehicle-stop.component.scss'],
	imports: [
		ReactiveFormsModule,
		InputDateComponent,
		InputLitresComponent,
		InputLocationComponent,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogModule,
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
		AfLoadingOverlayComponent,
	],
})
export class AddVehicleStopComponent extends ManageVehicleStopComponent {
	private readonly router = inject(Router);

	constructor() {
		super();
		this.subtitle.set('Vnesi novo točenje');

		const receiptDraft = readReceiptDraftFromNavigation(this.router);
		if (receiptDraft) {
			const { hasLocation } = applyReceiptDraftToControls(this.stopForm.controls, receiptDraft);
			if (receiptDraft.latitude != null) {
				this.currentLatitude.set(receiptDraft.latitude);
			}
			if (receiptDraft.longitude != null) {
				this.currentLongitude.set(receiptDraft.longitude);
			}
			this.checkIfOnlinePriceAllowed();
			if (hasLocation) {
				this.autoGetLocation = false;
			}
			if (receiptDraft.warnings?.length) {
				this.snackBar.open(receiptDraft.warnings.join(' '), 'OK', { duration: 8000 });
			}
		}
	}

	override saveStop(): void {
		super.saveStop();
		if (this.stopForm.valid) {
			this.prepareStopEntity();
			if (this.stop) {
				this.savingInProgress.set(true);
				this.stopApi.saveStop(this.vehicleId(), this.stop).subscribe({
					next: () => {
						this.snackBar.open('Točenje uspešno shranjeno.', 'OK');
						this.location.back();
					},
					error: (err: HttpErrorResponse) => {
						this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
						console.warn(err);
						this.savingInProgress.set(false);
					},
				});
			}
		} else {
			this.stopForm.markAllAsTouched();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}
}
