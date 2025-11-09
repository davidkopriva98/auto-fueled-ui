import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';

import { AfDrivingLocationsComponent } from '../../../../shared/components/af-driving-locations/af-driving-locations.component';
import { CreateEditTripComponent } from '../create-edit-trip.component';

@Component({
	selector: 'app-edit-trip',
	imports: [
		MatDialogContent,
		MatError,
		MatFormField,
		MatHint,
		MatInput,
		MatDialogActions,
		MatDialogTitle,
		ReactiveFormsModule,
		FormsModule,
		MatSlideToggle,
		MatButton,
		MatDialogClose,
		MatLabel,
		AfDrivingLocationsComponent,
	],
	templateUrl: '../create-edit-trip.component.html',
	styleUrl: '../create-edit-trip.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditTripComponent extends CreateEditTripComponent {
	constructor() {
		super();

		this.edit.set(true);

		if (this.data.trip) {
			this.tripForm.setValue({
				name: this.data.trip.name,
				start: this.data.trip.start,
				finish: this.data.trip.finish,
				comingBack: this.data.trip.comingBack,
				cityDriving: this.data.trip.cityDriving ?? 0,
				motorwayDriving: this.data.trip.motorwayDriving ?? 0,
				ruralDriving: this.data.trip.ruralDriving ?? 0,
				temporary: this.data.trip.temporary,
			});
			this.tripDistance.set(
				(this.data.trip.cityDriving ?? 0) + (this.data.trip.ruralDriving ?? 0) + (this.data.trip.motorwayDriving ?? 0),
			);
		} else {
			this.dialogRef.close(false);
		}
	}

	override saveTrip() {
		if (this.tripForm.valid && !this.sumError()) {
			super.createTripEntity();
			this.tripApi.updateTrip(this.data.trip!.id!, this.newTrip!).subscribe({
				next: () => {
					this.snackBar.open('Uspešno posodobljeno.');
					void this.dialogRef.close(true);
				},
				error: (err) => {
					this.snackBar.open('Napaka pri posodabljanju.', 'OK');
					console.error('Error while updating saved route', err);
				},
			});
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
