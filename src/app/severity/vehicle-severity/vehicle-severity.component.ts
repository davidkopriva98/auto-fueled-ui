import { ChangeDetectionStrategy, Component, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { take } from 'rxjs';
import { Severity } from '../../entities/severity';
import { SeverityRestApiService } from '../services/severity-rest-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ColourSeverityDialogComponent } from '../components/colour-severity-dialog/colour-severity-dialog.component';

import { NgForOf, NgIf, NgOptimizedImage } from '@angular/common';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ColourCardComponent } from '../components/colour-card/colour-card.component';
import { SkeletonColourCardComponent } from '../components/skeleton-colour-card/skeleton-colour-card.component';
import { QuickCreateSeverityDialogComponent } from '../components/quick-create-severity-dialog/quick-create-severity-dialog.component';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';

@Component({
	selector: 'app-vehicle-severity',
	templateUrl: './vehicle-severity.component.html',
	styleUrls: ['./vehicle-severity.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		NgIf,
		NgForOf,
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
	animations: [ITEMS_ANIMATION, LIST_ANIMATION(200)],
})
export class VehicleSeverityComponent implements OnInit {
	loading: WritableSignal<boolean> = signal(true);
	severities: Severity[] = [];
	skeletonSeverities = new Array(20);

	private vehicleId?: number;

	constructor(
		private route: ActivatedRoute,
		private severityApi: SeverityRestApiService,
		private snackbar: MatSnackBar,
		private dialog: MatDialog
	) {}

	ngOnInit(): void {
		this.route.params.pipe(take(1)).subscribe((param: Params) => {
			this.vehicleId = +param['vehicleId'];
			this.getAllSeverities();
		});
	}

	deleteColour(severityId: number): void {
		this.severityApi.deleteSeverity(this.vehicleId!, severityId).subscribe({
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
				data: { title: 'Dodaj novo barvo', vehicleId: this.vehicleId! },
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
				data: { title: 'Uredi barvo', vehicleId: this.vehicleId!, severity: severity },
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
				data: { title: 'Hitro ustvari barvno lestvico', vehicleId: this.vehicleId! },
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
		this.severityApi.getSeverities(this.vehicleId!).subscribe({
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
