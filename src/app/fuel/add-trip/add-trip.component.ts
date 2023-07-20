import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TripForm } from '../entities/trip-form';
import { atLeastOneValidator } from '../helpers/validators';
import { TripRestApiService } from '../services/trip-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Location, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Trip } from '../entities/trip';
import { UserService } from '../../services/user.service';
import { MatButtonModule } from '@angular/material/button';
import { TextFieldModule } from '@angular/cdk/text-field';
import { InputDrivingLocationComponent } from '../components/input-driving-location/input-driving-location.component';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-add-trip',
	templateUrl: './add-trip.component.html',
	styleUrls: ['./add-trip.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		ReactiveFormsModule,
		FormsModule,
		LabelManageComponent,
		MatFormFieldModule,
		MatInputModule,
		MatIconModule,
		InputDrivingLocationComponent,
		NgIf,
		TextFieldModule,
		MatButtonModule,
		MatSnackBarModule,
		MatBottomSheetModule,
	],
})
export class AddTripComponent implements OnInit {
	sliderHasErrors = false;
	tripDistance?: number;

	tripForm: FormGroup<TripForm> = new FormGroup<TripForm>(
		{
			cityDriving: new FormControl(null),
			ruralDriving: new FormControl(null),
			motorwayDriving: new FormControl(null),
			description: new FormControl(null, { validators: [Validators.required] }),
		},
		{ validators: [atLeastOneValidator] }
	);

	private vehicleId?: number;

	constructor(
		private tripApi: TripRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		private snackbar: MatSnackBar,
		private user: UserService
	) {}

	ngOnInit(): void {
		if (this.route.snapshot.paramMap.has('vehicleId')) {
			this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
		} else {
			this.snackbar.open('Napaka - manjka številka vozila', 'OK');
			this.location.back();
		}
	}

	save(): void {
		if (this.tripForm.valid) {
			const entity = this.createTripEntity();
			this.tripApi.createNewTrip(this.vehicleId!, entity).subscribe({
				next: () => {
					this.location.back();
				},
				error: (err) => {
					this.snackbar.open(`Napaka med ustvarjanjem poti (${err.status})`, 'OK');
					console.error('Error while creating trip', err);
					this.location.back();
				},
			});
		} else {
			this.tripForm.markAllAsTouched();
		}
	}

	private createTripEntity(): Trip {
		return {
			cityDriving: this.tripForm.value.cityDriving ?? 0,
			motorwayDriving: this.tripForm.value.motorwayDriving ?? 0,
			ruralDriving: this.tripForm.value.ruralDriving ?? 0,
			description: this.tripForm.value.description!,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
			vehicleId: this.vehicleId!,
		};
	}
}
