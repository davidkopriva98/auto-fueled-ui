import { ChangeDetectionStrategy, Component, inject, input, model, numberAttribute, signal } from '@angular/core';
import { BaseComponent } from '../../helpers/base-component';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TripForm } from '../entities/trip-form';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Trip } from '../entities/trip';
import { MatError, MatFormField, MatHint, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { InputDrivingLocationComponent } from '../../fuel/components/input-driving-location/input-driving-location.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TripsRestApiService } from '../services/trips-rest-api.service';
import { Location } from '@angular/common';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { MatSlideToggle } from '@angular/material/slide-toggle';

@Component({
	selector: 'app-create-edit-trip',
	standalone: true,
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
	templateUrl: './create-edit-trip.component.html',
	styleUrl: './create-edit-trip.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateEditTripComponent extends BaseComponent {
	tripDistance = model<number | undefined>(undefined);
	allowTemporary = input(false);
	vehicleId = input(undefined, { transform: (v) => numberAttribute(v, undefined) });

	tripForm = new FormGroup<TripForm>({
		name: new FormControl<string>('', {
			nonNullable: true,
			validators: [Validators.required, Validators.maxLength(255)],
		}),
		shortName: new FormControl<string | null>(null, {
			validators: [Validators.maxLength(255)],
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
	sumError = signal(false);
	loading = signal(false);
	protected newTrip?: Trip;
	protected location = inject(Location);
	protected tripApi = inject(TripsRestApiService);
	protected snackBar = inject(MatSnackBar);
	private navBarProperties = inject(NavBarPropertiesService);

	constructor() {
		super();

		this.navBarProperties.onSaveButtonClick.pipe(takeUntilDestroyed()).subscribe(() => this.saveTrip());
	}

	saveTrip(): void {}

	protected createTripEntity(): void {
		this.newTrip = {
			name: this.tripForm.value.name!,
			shortName: this.tripForm.value.shortName!,
			start: this.tripForm.value.start!,
			finish: this.tripForm.value.finish!,
			comingBack: this.tripForm.value.comingBack!,
			cityDriving: this.tripForm.value.cityDriving ?? undefined,
			motorwayDriving: this.tripForm.value.motorwayDriving ?? undefined,
			ruralDriving: this.tripForm.value.ruralDriving ?? undefined,
			temporary: this.tripForm.value.temporary!,
		};
	}
}
