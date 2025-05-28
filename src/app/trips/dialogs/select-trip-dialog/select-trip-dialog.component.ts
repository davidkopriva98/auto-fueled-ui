import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Trip } from '../../entities/trip';
import {
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { MatButton } from '@angular/material/button';
import { SelectTripsComponent } from '../../components/select-trips/select-trips.component';
import { TripDescriptionsHelper } from '../../helpers/trip-descriptions.helper';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-select-trip-dialog',
	imports: [
		MatDialogTitle,
		MatDialogContent,
		MtxLoader,
		MatDialogActions,
		MatButton,
		MatDialogClose,
		SelectTripsComponent,
		MatProgressSpinner,
	],
	templateUrl: './select-trip-dialog.component.html',
	styleUrl: './select-trip-dialog.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectTripDialogComponent {
	loading = signal(true);
	trips = signal<Trip[]>([]);

	sumCity = 0;
	sumRural = 0;
	sumMotorway = 0;
	selectedTrips = new Map<number, number>();
	protected dialog = inject<MatDialogRef<SelectTripDialogComponent>>(MatDialogRef);

	addTrip(change: { trip: Trip; number: number }) {
		const trip = change.trip;
		const valueAsNumber = change.number;
		const prev = this.selectedTrips.get(trip.id!) ?? 0;

		this.selectedTrips.set(trip.id!, valueAsNumber);
		if (valueAsNumber > prev) {
			this.sumCity += (trip.cityDriving ?? 0) * (valueAsNumber - prev);
			this.sumRural += (trip.ruralDriving ?? 0) * (valueAsNumber - prev);
			this.sumMotorway += (trip.motorwayDriving ?? 0) * (valueAsNumber - prev);
		} else {
			this.sumCity -= (trip.cityDriving ?? 0) * (prev - valueAsNumber);
			this.sumRural -= (trip.ruralDriving ?? 0) * (prev - valueAsNumber);
			this.sumMotorway -= (trip.motorwayDriving ?? 0) * (prev - valueAsNumber);
			if (valueAsNumber === 0) {
				this.selectedTrips.delete(trip.id!);
			}
		}
	}

	useSelectedTrips() {
		const description = TripDescriptionsHelper.getTripsDescription(this.trips(), this.selectedTrips);

		const data: Trip = {
			comingBack: false,
			finish: '',
			start: '',
			name: description,
			cityDriving: this.sumCity,
			ruralDriving: this.sumRural,
			motorwayDriving: this.sumMotorway,
			temporary: true,
		};
		this.dialog.close(data);
	}
}
