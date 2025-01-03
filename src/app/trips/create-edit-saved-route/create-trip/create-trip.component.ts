import { ChangeDetectionStrategy, Component, effect } from '@angular/core';
import { CreateEditTripComponent } from '../create-edit-trip.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { InputDrivingLocationComponent } from '../../../fuel/components/input-driving-location/input-driving-location.component';
import { PageMode } from '../../../helpers/page-mode.enum';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { MatSlideToggle } from '@angular/material/slide-toggle';

@Component({
    selector: 'app-create-trip',
    imports: [
        ReactiveFormsModule,
        MatFormField,
        MatInput,
        MatHint,
        MatFabButton,
        MatIcon,
        InputDrivingLocationComponent,
        FormsModule,
        MatSuffix,
        MatLabel,
        MatError,
        MtxLoader,
        MatSlideToggle,
    ],
    templateUrl: '../create-edit-trip.component.html',
    styleUrl: '../create-edit-trip.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateTripComponent extends CreateEditTripComponent {
	constructor() {
		super();

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: true,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.CREATE_EDIT_TRIP,
				});
			},
			{ allowSignalWrites: true },
		);
	}

	override saveTrip() {
		if (this.tripForm.valid && !this.sumError()) {
			super.createTripEntity();
			if (this.allowTemporary() && this.vehicleId()) {
				this.tripApi.createTemporaryTrip(this.vehicleId()!, this.newTrip!).subscribe({
					next: () => {
						this.snackBar.open('Uspešno shranjeno.');
						void this.location.back();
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
						void this.location.back();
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
