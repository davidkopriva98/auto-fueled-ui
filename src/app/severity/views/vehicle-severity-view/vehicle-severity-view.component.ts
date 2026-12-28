import { NgOptimizedImage } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	input,
	numberAttribute,
	signal,
} from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

import { Severity } from '../../../entities/severity';
import { BaseComponent } from '../../../helpers/base-component';
import { smallerDialogMinWidth, smallerDialogWidth } from '../../../helpers/dialog-dimensions';
import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { isTwinkleLightsActive } from '../../../shared/holiday/holiday-season';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { ColourCardComponent } from '../../components/colour-card/colour-card.component';
import { ColourSeverityDialogComponent } from '../../dialogs/colour-severity-dialog/colour-severity-dialog.component';
import { QuickCreateSeverityDialogComponent } from '../../dialogs/quick-create-severity-dialog/quick-create-severity-dialog.component';
import { SeverityRestApiService } from '../../services/severity-rest-api.service';

@Component({
	selector: 'app-vehicle-severity-view',
	templateUrl: './vehicle-severity-view.component.html',
	styleUrls: ['./vehicle-severity-view.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MtxLoaderModule,
		ColourCardComponent,
		MatIconModule,
		MatButtonModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogModule,
		AfGridComponent,
		AfSkeletonGridCardsComponent,
		AfNoDataComponent,
		NgOptimizedImage,
	],
	animations: [skeletonFadeOut],
	host: { class: 'selected-vehicle-page page-column' },
})
export class VehicleSeverityViewComponent extends BaseComponent {
	readonly loading = signal(true);
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	protected selectedVehicleService = inject(SelectedVehicleService);

	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(3, 1fr)'));

	readonly severities = signal<Severity[]>([]);
	skeletonSeverities = new Array(20);

	protected snackbar = inject(MatSnackBar);
	protected severityApi = inject(SeverityRestApiService);
	protected readonly isChristmasTime = isTwinkleLightsActive;
	private afDialog = inject(AfDialogService);

	constructor() {
		super();

		effect(() => {
			console.debug(`Vehicle id changed: ${this.vehicleId()}`);
			this.getAllSeverities();
		});
	}

	deleteColour(severityId: number): void {
		this.severityApi.deleteSeverity(this.vehicleId(), severityId).subscribe({
			next: () => {
				this.snackbar.open('Barva izbrisana', 'OK');
				this.getAllSeverities();
			},
			error: (err: HttpErrorResponse) => {
				this.snackbar.open(`Napaka (${err.status}) pri brisanju barve`, 'OK');
				console.error('Error while deleting severity', err);
			},
		});
	}

	addNewColour(): void {
		this.afDialog
			.openDialog(ColourSeverityDialogComponent, {
				data: { title: 'Dodaj novo barvo', vehicleId: this.vehicleId() },
			})
			.afterClosed()
			.subscribe((value) => {
				if (value === true) {
					this.loading.set(true);
					this.getAllSeverities();
				}
			});
	}

	editColour(severity: Severity): void {
		this.afDialog
			.openDialog(ColourSeverityDialogComponent, {
				data: { title: 'Uredi barvo', vehicleId: this.vehicleId(), severity: severity },
			})
			.afterClosed()
			.subscribe((value) => {
				if (value === true) {
					this.loading.set(true);
					this.getAllSeverities();
				}
			});
	}

	magicSeverity(): void {
		this.afDialog
			.openDialog(QuickCreateSeverityDialogComponent, {
				data: { title: 'Hitro ustvari barvno lestvico', vehicleId: this.vehicleId() },
				width: smallerDialogWidth,
				minWidth: smallerDialogMinWidth,
			})
			.afterClosed()
			.subscribe((value) => {
				if (value === true) {
					this.loading.set(true);
					this.getAllSeverities();
				}
			});
	}

	private getAllSeverities(): void {
		this.severityApi.getSeverities(this.vehicleId()).subscribe({
			next: (value) => {
				this.severities.set(value);
				setTimeout(() => {
					this.loading.set(false);
				}, 300);
			},
			error: (err: HttpErrorResponse) => {
				this.loading.set(false);
				console.error('Error while getting severities', err);
				this.snackbar.open(`Napaka med pridobivanjem barvne lestvice (${err.status})`, 'OK');
			},
		});
	}
}
