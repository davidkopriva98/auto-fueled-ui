import { Location, NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { HttpErrorResponse, HttpParams, httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { take } from 'rxjs';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { BaseComponent } from '../../../helpers/base-component';
import { isChristmasTime } from '../../../helpers/christmas-time';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfSkeletonCardComponent } from '../../../shared/components/skeletons/af-skeleton-card/af-skeleton-card.component';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { TripCardComponent } from '../../components/trip-card/trip-card.component';
import { CreateTripComponent } from '../../dialogs/create-edit-trip/create-trip/create-trip.component';
import { EditTripComponent } from '../../dialogs/create-edit-trip/edit-trip/edit-trip.component';
import { Trip } from '../../entities/trip';
import { TripsRestApiService } from '../../services/trips-rest-api.service';

@Component({
	selector: 'app-trips-view',
	imports: [
		NgOptimizedImage,
		MatFabButton,
		MatIcon,
		AfNavbarComponent,
		AfCardComponent,
		AfGridComponent,
		FormsModule,
		MatChipOption,
		MatChipListbox,
		AfSkeletonGridCardsComponent,
		AfSkeletonCardComponent,
		AfNoDataComponent,
		TripCardComponent,
		MatMiniFabButton,
		NgTemplateOutlet,
	],
	templateUrl: './trips-view.component.html',
	styleUrl: './trips-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'page-column' },
	animations: [skeletonFadeOut],
})
export class TripsViewComponent extends BaseComponent {
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(3, 1fr)'));
	readonly chipPadding = computed(() =>
		this.deviceSize.isHandset()
			? 'var(--af-gap-small) var(--af-gap-small) 0'
			: 'var(--af-gap-medium) var(--af-gap-medium) 0',
	);
	readonly selectedLocationFilter = signal<string | undefined>(undefined);
	protected readonly isChristmasTime = isChristmasTime;
	private tripsParam = computed(() => {
		if (this.selectedLocationFilter() && this.selectedLocationFilter()!.length > 0) {
			return new HttpParams().set('location', this.selectedLocationFilter()!);
		}
		return new HttpParams();
	});
	private tripsApiService = inject(TripsRestApiService);
	private location = inject(Location);
	private snackBar = inject(MatSnackBar);
	private afDialog = inject(AfDialogService);
	private readonly tripsResource = httpResource<Trip[]>(() => ({
		url: this.tripsApiService.getAllTripsUrl,
		params: this.tripsParam(),
	}));
	trips = computed(() => {
		if (this.tripsResource.hasValue() && this.tripsResource.statusCode() === 200) {
			return this.tripsResource.value() ?? [];
		}
		return [];
	});
	private readonly tripLocationsResource = httpResource<string[]>(() => this.tripsApiService.getAllTripLocationsUrl);
	tripLocations = computed(() => {
		if (this.tripLocationsResource.hasValue()) {
			return this.tripLocationsResource.value() ?? [];
		}
		return [];
	});
	readonly isLoading = computed(() => this.tripsResource.isLoading() || this.tripLocationsResource.isLoading());

	constructor() {
		super('small', 'medium');

		effect(() => {
			if (this.tripsResource.error()) {
				const error = this.tripsResource.error() as HttpErrorResponse;
				console.error(error);
				this.snackBar.open('Napaka pri pridobivanju podatkov.', 'OK');
				this.location.back();
			}
		});
	}

	deleteTrip(trip: Trip): void {
		this.tripsApiService.deleteTrip(trip.id!).subscribe({
			next: () => {
				this.tripsResource.reload();
				this.snackBar
					.open('Uspešno izbrisan.', 'Razveljavi')
					.onAction()
					.subscribe(() => {
						const revertEntity = { ...trip };
						revertEntity.id = undefined;
						this.tripsApiService.createTrip(revertEntity).subscribe(() => this.tripsResource.reload());
					});
			},
			error: (err: HttpErrorResponse) => {
				console.error(err);
				this.snackBar.open('Napaka pri brisanju.', 'OK');
			},
		});
	}

	openCreateDialog() {
		this.afDialog
			.openDialog(CreateTripComponent, { data: { allowTemporary: false } }, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.pipe(take(1))
			.subscribe((value) => {
				if (value) {
					this.tripsResource.reload();
				}
			});
	}

	openEditDialog(trip: Trip) {
		this.afDialog
			.openDialog(EditTripComponent, { data: { allowTemporary: false, trip: trip } }, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.pipe(take(1))
			.subscribe((value) => {
				if (value) {
					this.tripsResource.reload();
				}
			});
	}
}
