import { DIALOG_DATA } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject, model, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import {
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AfDrivingLocationsComponent } from '../../../shared/components/af-driving-locations/af-driving-locations.component';
import { Trip } from '../../entities/trip';
import { TripForm } from '../../entities/trip-form';
import { TripsRestApiService } from '../../services/trips-rest-api.service';

@Component({
	selector: 'app-create-edit-trip',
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
	templateUrl: './create-edit-trip.component.html',
	styleUrl: './create-edit-trip.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'af-dialog' },
})
export class CreateEditTripComponent {
	readonly tripDistance = model<number | undefined>(undefined);
	data = inject<{ allowTemporary: boolean; vehicleId?: number; trip?: Trip }>(DIALOG_DATA);
	readonly edit = signal(false);

	tripForm = new FormGroup<TripForm>({
		name: new FormControl<string>('', {
			nonNullable: true,
			validators: [Validators.required, Validators.maxLength(255)],
		}),
		start: new FormControl<string>('', {
			nonNullable: true,
			validators: [Validators.required, Validators.maxLength(128)],
		}),
		finish: new FormControl<string>('', {
			nonNullable: true,
			validators: [Validators.required, Validators.maxLength(128)],
		}),
		comingBack: new FormControl(false, { nonNullable: true, validators: [Validators.required] }),
		cityDriving: new FormControl<number | null>(null),
		motorwayDriving: new FormControl<number | null>(null),
		ruralDriving: new FormControl<number | null>(null),
		temporary: new FormControl<boolean>(false, { nonNullable: true }),
	});

	readonly sumError = signal(false);
	protected newTrip?: Trip;
	protected dialogRef = inject(MatDialogRef<CreateEditTripComponent>);
	protected tripApi = inject(TripsRestApiService);
	protected snackBar = inject(MatSnackBar);

	saveTrip(): void {
		// Needs to be overridden
	}

	protected createTripEntity(): void {
		this.newTrip = {
			name: this.tripForm.value.name!.trim(),
			start: this.tripForm.value.start!.trim(),
			finish: this.tripForm.value.finish!.trim(),
			comingBack: this.tripForm.value.comingBack!,
			cityDriving: this.tripForm.value.cityDriving ?? undefined,
			motorwayDriving: this.tripForm.value.motorwayDriving ?? undefined,
			ruralDriving: this.tripForm.value.ruralDriving ?? undefined,
			temporary: this.tripForm.value.temporary!,
		};
	}
}
