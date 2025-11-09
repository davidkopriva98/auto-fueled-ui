import { ChangeDetectionStrategy, Component, inject, model, output } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Trip } from '../../entities/trip';
import { TripsRestApiService } from '../../services/trips-rest-api.service';
import { SelectTripCardHolderComponent } from '../select-trip-card-holder/select-trip-card-holder.component';

@Component({
	selector: 'app-select-trips',
	imports: [SelectTripCardHolderComponent],
	templateUrl: './select-trips.component.html',
	styleUrl: './select-trips.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectTripsComponent {
	readonly trips = model<Trip[]>([]);
	readonly loading = model<boolean>(true);

	readonly numberChange = output<{ trip: Trip; number: number }>();
	readonly closeDialog = output();
	private tripApi = inject(TripsRestApiService);
	private snackBar = inject(MatSnackBar);

	constructor() {
		this.getAllTrips();
	}

	updateTrip(trip: Trip, $event: number) {
		this.numberChange.emit({ trip: trip, number: $event });
	}

	private getAllTrips(): void {
		this.tripApi.getAllTrips().subscribe({
			next: (savedRoutes) => {
				this.trips.set(savedRoutes.body ?? []);
				setTimeout(() => this.loading.set(false), 300);
			},
			error: (error) => {
				this.loading.set(false);
				console.error(error);
				this.snackBar.open('Napaka pri pridobivanju podatkov.', 'OK');
				this.closeDialog.emit();
			},
		});
	}
}
