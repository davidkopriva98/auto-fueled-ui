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
import { TripCardComponent } from '../../components/trip-card/trip-card.component';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatPrefix, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { SelectTripsComponent } from '../../components/select-trips/select-trips.component';

@Component({
	selector: 'app-select-trip-dialog',
	standalone: true,
	imports: [
		MatDialogTitle,
		MatDialogContent,
		MtxLoader,
		TripCardComponent,
		MatDialogActions,
		MatButton,
		MatFormField,
		MatLabel,
		MatInput,
		MatPrefix,
		MatSuffix,
		MatIconButton,
		MatIcon,
		MatDialogClose,
		SelectTripsComponent,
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
		let description = '';
		[...this.selectedTrips.keys()].forEach((key) => {
			const shortName = this.trips().find((trip) => trip.id === key)!.shortName;
			description += shortName ? `${shortName}, ` : '';
		});
		description = description.trim();
		const data: Trip = {
			name: description,
			cityDriving: this.sumCity,
			ruralDriving: this.sumRural,
			motorwayDriving: this.sumMotorway,
			temporary: true,
		};
		this.dialog.close(data);
	}
}
