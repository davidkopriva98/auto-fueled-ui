import {
	ChangeDetectionStrategy,
	Component,
	effect,
	inject,
	input,
	numberAttribute,
	signal,
	WritableSignal,
} from '@angular/core';
import { Severity } from '../../entities/severity';
import { SeverityRestApiService } from '../services/severity-rest-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ColourSeverityDialogComponent } from '../components/colour-severity-dialog/colour-severity-dialog.component';

import { NgOptimizedImage } from '@angular/common';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ColourCardComponent } from '../components/colour-card/colour-card.component';
import { SkeletonColourCardComponent } from '../components/skeleton-colour-card/skeleton-colour-card.component';
import { QuickCreateSeverityDialogComponent } from '../components/quick-create-severity-dialog/quick-create-severity-dialog.component';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';
import { smallerDialogMinWidth, smallerDialogWidth } from '../../helpers/dialog-dimensions';

@Component({
    selector: 'app-vehicle-severity',
    templateUrl: './vehicle-severity.component.html',
    styleUrls: ['./vehicle-severity.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        MtxLoaderModule,
        ColourCardComponent,
        SkeletonColourCardComponent,
        NgOptimizedImage,
        NavBarComponent,
        MatIconModule,
        MatButtonModule,
        MatSnackBarModule,
        MatBottomSheetModule,
        MatDialogModule,
    ],
    animations: [ITEMS_ANIMATION, LIST_ANIMATION()]
})
export class VehicleSeverityComponent extends BaseComponent {
	loading: WritableSignal<boolean> = signal(true);
	severities: Severity[] = [];
	skeletonSeverities = new Array(20);

	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	protected snackbar = inject(MatSnackBar);
	protected severityApi = inject(SeverityRestApiService);
	protected dialog = inject(MatDialog);

	constructor() {
		super();

		effect(
			() => {
				this.getAllSeverities();
				this.pageProperties.set({
					title: 'Barvna lestvica',
					forceHide: false,
					mode: 'vehicle-details',
					vehicleId: this.vehicleId(),
					pageMode: PageMode.SEVERITY,
				});
			},
			{ allowSignalWrites: true },
		);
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
		this.dialog
			.open(ColourSeverityDialogComponent, {
				data: { title: 'Dodaj novo barvo', vehicleId: this.vehicleId()! },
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
		this.dialog
			.open(ColourSeverityDialogComponent, {
				data: { title: 'Uredi barvo', vehicleId: this.vehicleId()!, severity: severity },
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
		this.dialog
			.open(QuickCreateSeverityDialogComponent, {
				data: { title: 'Hitro ustvari barvno lestvico', vehicleId: this.vehicleId()! },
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
				this.severities = value;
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
