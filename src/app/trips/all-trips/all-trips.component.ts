import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { TripsRestApiService } from '../services/trips-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Trip } from '../entities/trip';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { NgOptimizedImage } from '@angular/common';
import { TripCardComponent } from '../components/trip-card/trip-card.component';
import { isChristmasTime } from '../../helpers/christmas-time';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-all-trips',
	standalone: true,
	imports: [MtxLoader, NgOptimizedImage, TripCardComponent, MatFabButton, MatIcon, RouterLink],
	templateUrl: './all-trips.component.html',
	styleUrl: './all-trips.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllTripsComponent extends BaseComponent {
	loading = signal(true);
	trips = signal<Trip[]>([]);
	protected readonly isChristmasTime = isChristmasTime;
	private tripsApiService = inject(TripsRestApiService);
	private snackBar = inject(MatSnackBar);

	constructor() {
		super();
		this.getAllTrips();

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: false,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.ALL_TRIPS,
				});
			},
			{ allowSignalWrites: true },
		);
	}

	deleteTrip(trip: Trip): void {
		this.loading.set(true);
		this.tripsApiService.deleteTrip(trip.id!).subscribe({
			next: (value) => {
				this.snackBar
					.open('Uspešno izbrisan.', 'Razveljavi')
					.onAction()
					.subscribe(() => {
						const revertEntity = { ...trip };
						revertEntity.id = undefined;
						this.tripsApiService.createTrip(revertEntity).subscribe(() => this.getAllTrips());
					});
				this.getAllTrips();
			},
			error: (err: HttpErrorResponse) => {
				console.error(err);
				this.snackBar.open('Napaka pri brisanju.', 'OK');
				this.getAllTrips();
			},
		});
	}

	private getAllTrips(): void {
		this.tripsApiService.getAllTrips().subscribe({
			next: (savedRoutes) => {
				this.loading.set(false);
				this.trips.set(savedRoutes.body ?? []);
			},
			error: (error) => {
				this.loading.set(false);
				console.error(error);
				this.snackBar.open('Napaka pri pridobivanju podatkov.', 'OK');
				this.trips.set([]);
			},
		});
	}
}
