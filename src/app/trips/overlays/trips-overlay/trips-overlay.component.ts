import { ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { CommonModule } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { Trip } from '../../entities/trip';
import { BasicTripCardComponent } from '../../components/basic-trip-card/basic-trip-card.component';
import { TripsRestApiService } from '../../services/trips-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';

@Component({
	selector: 'app-trips-overlay',
	imports: [
		CommonModule,
		MatCardModule,
		MatButtonModule,
		MatIconModule,
		BasicTripCardComponent,
		MatProgressSpinner,
		AfGridComponent,
	],
	templateUrl: './trips-overlay.component.html',
	styleUrls: ['./trips-overlay.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripsOverlayComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
	private vehicleApi = inject(VehicleRestApiService);
	private readonly tripsResource = httpResource<Trip[]>(() => this.vehicleApi.vehicleTripsUrl(this.vehicleId()), {
		defaultValue: [],
	});
	readonly trips = computed(() => {
		if (this.tripsResource.hasValue()) {
			return this.tripsResource.value();
		}
		return [];
	});
	readonly loading = computed(() => this.tripsResource.isLoading());
	private snackbar = inject(MatSnackBar);
	private tripApi = inject(TripsRestApiService);

	deleteTrip(trip: Trip): void {
		if (trip.temporary) {
			this.tripApi.deleteTrip(trip.id!).subscribe({
				next: () => {
					this.snackbar.open('Uspešno izbrisan.');
					this.tripsResource.reload();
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
					this.tripsResource.reload();
				},
				error: (err) => {
					console.error('Error while removing link trip.', err);
					this.snackbar.open('Napaka pri brisanju.');
				},
			});
		}
	}
}
