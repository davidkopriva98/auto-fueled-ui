import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
	MAT_DIALOG_DATA,
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { SelectTripsComponent } from '../../components/select-trips/select-trips.component';
import { Trip } from '../../entities/trip';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-connect-trip-dialog',
	imports: [
		MatButton,
		MatDialogActions,
		MatDialogTitle,
		MatDialogContent,
		MtxLoader,
		SelectTripsComponent,
		MatDialogClose,
		MatProgressSpinner,
	],
	templateUrl: './connect-trip-dialog.component.html',
	styleUrl: './connect-trip-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConnectTripDialogComponent {
	loading = signal(true);
	trips = signal<Trip[]>([]);

	selectedTrips = new Map<number, number>();
	data = inject<{ vehicleId: number }>(MAT_DIALOG_DATA);

	protected dialog = inject<MatDialogRef<ConnectTripDialogComponent>>(MatDialogRef);
	private vehicleApi = inject(VehicleRestApiService);
	private snackbar = inject(MatSnackBar);

	addTrip(change: { trip: Trip; number: number }) {
		const trip = change.trip;
		const valueAsNumber = change.number;

		this.selectedTrips.set(trip.id!, valueAsNumber);
		if (valueAsNumber === 0) {
			this.selectedTrips.delete(trip.id!);
		}
	}

	useSelectedTrips() {
		const trips: number[] = [];
		this.selectedTrips.forEach((amount, tripId) => {
			for (let i = 0; i < amount; i++) {
				trips.push(tripId);
			}
		});
		this.vehicleApi.saveVehicleTrips(this.data.vehicleId, trips).subscribe({
			next: (number) => {
				this.dialog.close(undefined);
			},
			error: (err) => {
				console.error(err);
				this.snackbar.open('Napaka pri shranjevanju');
				this.dialog.close(undefined);
			},
		});
	}
}
