import { ChangeDetectionStrategy, Component, effect, input, numberAttribute } from '@angular/core';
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
    selector: 'app-edit-trip',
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
export class EditTripComponent extends CreateEditTripComponent {
	protected tripId = input.required({
		transform: (v) => numberAttribute(v, -1),
	});

	constructor() {
		super();
		this.loading.set(true);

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

		effect(() => {
			console.debug(`savedRouteId updated to ${this.tripId()}`);
			this.getTrip();
		});
	}

	override saveTrip() {
		if (this.tripForm.valid && !this.sumError()) {
			super.createTripEntity();
			this.tripApi.updateTrip(this.tripId(), this.newTrip!).subscribe({
				next: () => {
					this.snackBar.open('Uspešno posodobljeno.');
					void this.location.back();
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

	private getTrip(): void {
		this.tripApi.getTrip(this.tripId()).subscribe({
			next: (response) => {
				if (response.ok) {
					this.tripForm.setValue({
						name: response.body!.name,
						start: response.body!.start,
						finish: response.body!.finish,
						comingBack: response.body!.comingBack,
						cityDriving: response.body!.cityDriving ?? 0,
						motorwayDriving: response.body!.motorwayDriving ?? 0,
						ruralDriving: response.body!.ruralDriving ?? 0,
						temporary: response.body!.temporary,
					});
					this.tripDistance.set(
						(response.body!.cityDriving ?? 0) +
							(response.body!.ruralDriving ?? 0) +
							(response.body!.motorwayDriving ?? 0),
					);
					setTimeout(() => this.loading.set(false), 300);
				} else {
					this.snackBar.open('Napaka med pridobivanjem poti');
					this.location.back();
				}
			},
			error: (err) => {
				console.error('Error while fetching trip', err);
				this.snackBar.open('Napaka med pridobivanjem poti');
				this.location.back();
			},
		});
	}
}
