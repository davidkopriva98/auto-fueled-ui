import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { TripsRestApiService } from '../../services/trips-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Trip } from '../../entities/trip';
import { Location, NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { isChristmasTime } from '../../../helpers/christmas-time';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { BaseComponent } from '../../../helpers/base-component';
import { HttpErrorResponse } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { AfNavbarComponent } from '../../../shared/components/af-navbar/af-navbar.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { FormsModule } from '@angular/forms';
import { CreateTripComponent } from '../../dialogs/create-edit-trip/create-trip/create-trip.component';
import { EditTripComponent } from '../../dialogs/create-edit-trip/edit-trip/edit-trip.component';
import { take } from 'rxjs';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { AfSkeletonCardComponent } from '../../../shared/components/skeletons/af-skeleton-card/af-skeleton-card.component';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { TripCardComponent } from '../../components/trip-card/trip-card.component';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';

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
	private tripsApiService = inject(TripsRestApiService);
	private location = inject(Location);
	private snackBar = inject(MatSnackBar);
	private afDialog = inject(AfDialogService);
	private readonly tripsResource = rxResource({
		request: () => this.selectedLocationFilter() ?? '',
		loader: (params) => this.tripsApiService.getAllTrips(params.request),
	});
	trips = computed(() => {
		if (this.tripsResource.hasValue() && this.tripsResource.value()!.status === 200) {
			return this.tripsResource.value()!.body ?? [];
		}
		return [];
	});
	private readonly tripLocationsResource = rxResource({
		loader: () => this.tripsApiService.getAllTripLocations(),
	});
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
			next: (value) => {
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
