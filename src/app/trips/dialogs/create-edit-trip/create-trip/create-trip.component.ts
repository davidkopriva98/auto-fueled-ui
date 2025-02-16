import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CreateEditTripComponent } from '../create-edit-trip.component';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { InputDrivingLocationComponent } from '../../../../fuel/components/input-driving-location/input-driving-location.component';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatButton, MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { AfDrivingLocationsComponent } from '../../../../shared/components/af-driving-locations/af-driving-locations.component';

@Component({
	selector: 'app-create-trip',
	imports: [
		MatDialogContent,
		InputDrivingLocationComponent,
		MatError,
		MatFabButton,
		MatFormField,
		MatHint,
		MatIcon,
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
export class CreateTripComponent extends CreateEditTripComponent {
	override saveTrip() {
		if (this.tripForm.valid && !this.sumError()) {
			super.createTripEntity();
			if (this.data.allowTemporary && this.data.vehicleId) {
				this.tripApi.createTemporaryTrip(this.data.vehicleId, this.newTrip!).subscribe({
					next: () => {
						this.snackBar.open('Uspešno shranjeno.');
						this.dialogRef.close(true);
					},
					error: (err) => {
						this.snackBar.open('Napaka pri shranjevanju.', 'OK');
						console.error('Error while saving saved route', err);
					},
				});
			} else {
				this.tripApi.createTrip(this.newTrip!).subscribe({
					next: () => {
						this.snackBar.open('Uspešno shranjeno.');
						this.dialogRef.close(true);
					},
					error: (err) => {
						this.snackBar.open('Napaka pri shranjevanju.', 'OK');
						console.error('Error while saving saved route', err);
					},
				});
			}
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
