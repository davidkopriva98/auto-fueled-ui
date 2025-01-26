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
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { Trip } from '../../entities/trip';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { BasicTripCardComponent } from '../basic-trip-card/basic-trip-card.component';
import { TripsRestApiService } from '../../services/trips-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
	selector: 'app-trips-popover',
	imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MtxLoader, BasicTripCardComponent],
	templateUrl: './trips-popover.component.html',
	styleUrls: ['./trips-popover.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripsPopoverComponent {
	vehicleId = input.required({ transform: (v) => numberAttribute(v) });

	trips: WritableSignal<Trip[]> = signal([]);
	loading: WritableSignal<boolean> = signal(true);

	private vehicleApi = inject(VehicleRestApiService);
	private snackbar = inject(MatSnackBar);
	private tripApi = inject(TripsRestApiService);

	constructor() {
		effect(() => {
			if (this.vehicleId()) {
				this.getTrips();
			}
		});
	}

	deleteTrip(trip: Trip): void {
		if (trip.temporary) {
			this.tripApi.deleteTrip(trip.id!).subscribe({
				next: () => {
					this.snackbar.open('Uspešno izbrisan.');
					this.getTrips();
				},
				error: (err) => {
					console.error('Error while deleting temp trip.', err);
					this.snackbar.open('Napaka pri brisanju.');
				},
			});
		} else {
			this.tripApi.unlinkTrip(trip.id!, this.vehicleId()).subscribe({
				next: () => {
					this.snackbar.open('Uspešno izbrisan.');
					this.getTrips();
				},
				error: (err) => {
					console.error('Error while removing link trip.', err);
					this.snackbar.open('Napaka pri brisanju.');
				},
			});
		}
	}

	private getTrips(): void {
		this.vehicleApi.getVehicleTrips(this.vehicleId()).subscribe({
			next: (trips) => {
				this.trips.set(trips.body ?? []);
				this.loading.set(false);
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching all vehicle trips.', err);
				this.trips.set([]);
				this.loading.set(false);
			},
		});
	}
}
