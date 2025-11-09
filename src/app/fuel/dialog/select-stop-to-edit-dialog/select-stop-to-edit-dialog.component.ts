import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButton } from '@angular/material/button';
import {
	MAT_DIALOG_DATA,
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

import { Stop } from '../../../entities/stop';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { StopInsetComponent } from '../../components/stop-inset/stop-inset.component';

@Component({
	selector: 'app-select-stop-to-edit-dialog',
	templateUrl: './select-stop-to-edit-dialog.component.html',
	styleUrls: ['./select-stop-to-edit-dialog.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MtxLoaderModule,
		StopInsetComponent,
		RouterLink,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogContent,
		MatDialogTitle,
		MatButton,
		MatDialogActions,
		MatDialogClose,
		MatProgressSpinner,
	],
})
export class SelectStopToEditDialogComponent {
	stops: Stop[] = [];
	loading = signal(true);
	protected dialog = inject<MatDialogRef<SelectStopToEditDialogComponent>>(MatDialogRef);
	protected snackbar = inject(MatSnackBar);
	private data = inject<{ vehicleId: number; consumptionId: number }>(MAT_DIALOG_DATA);
	private consumptionApi = inject(ConsumptionRestApiService);

	constructor() {
		if (this.data.vehicleId && this.data.consumptionId) {
			this.getConsumptionStops(this.data.vehicleId, this.data.consumptionId);
		}
	}

	private getConsumptionStops(vehicleId: number, consumptionId: number): void {
		this.consumptionApi.getConsumptionById(vehicleId, consumptionId).subscribe({
			next: (value) => {
				this.stops = value.stopDtos;
				this.loading.set(false);
			},
			error: (err: HttpErrorResponse) => {
				this.dialog.close(undefined);
				this.snackbar.open(`Napaka med pridobivanjem tankanj (${err.status})`, 'OK');
				console.error('Error while getting consumption', err);
			},
		});
	}
}
