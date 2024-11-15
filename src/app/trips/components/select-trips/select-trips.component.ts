import { ChangeDetectionStrategy, Component, inject, model, output } from '@angular/core';
import { MatFormField } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { Trip } from '../../entities/trip';
import { TripsRestApiService } from '../../services/trips-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
	selector: 'app-select-trips',
	standalone: true,
	imports: [MatFormField, MatIcon, MatIconButton, MatInput, TripCardComponent],
	templateUrl: './select-trips.component.html',
	styleUrl: './select-trips.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectTripsComponent {
	trips = model<Trip[]>([]);
	loading = model<boolean>(true);

	numberChange = output<{ trip: Trip; number: number }>();
	closeDialog = output();
	private tripApi = inject(TripsRestApiService);
	private snackBar = inject(MatSnackBar);

	constructor() {
		this.getAllTrips();
	}

	addTrip(num: number, trip: Trip): void {
		this.numberChange.emit({ number: num, trip: trip });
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
