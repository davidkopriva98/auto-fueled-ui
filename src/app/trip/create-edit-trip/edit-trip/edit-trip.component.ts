import { ChangeDetectionStrategy, Component, inject, Input, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { InputDrivingLocationComponent } from '../../../fuel/components/input-driving-location/input-driving-location.component';
import { TextFieldModule } from '@angular/cdk/text-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { CreateEditTripComponent } from '../create-edit-trip.component';
import { TripRestApiService } from '../../services/trip-rest-api.service';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-edit-trip',
	templateUrl: '../create-edit-trip.component.html',
	styleUrls: ['../create-edit-trip.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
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
		MtxLoaderModule,
		RouterLink,
	],
})
export class EditTripComponent extends CreateEditTripComponent implements OnInit {
	@Input({ required: true }) tripId!: number;

	private tripApi = inject(TripRestApiService);

	override ngOnInit() {
		super.ngOnInit();
		this.title = 'Uredi vožnjo';
		this.tripId = +this.tripId;
		if (!this.tripId) {
			this.snackbar.open('Napaka - manjkajoči podatki v URL.', 'OK');
			this.location.back();
		}
		this.getTrip();
	}

	override save(): void {
		super.save();
		if (this.entityToSend != null) {
			this.tripApi.editTrip(this.vehicleId!, this.tripId, this.entityToSend).subscribe({
				next: () => {
					this.location.back();
				},
				error: (err) => {
					this.snackbar.open(`Napaka med posodabljanjem vožnje (${err.status})`, 'OK');
					console.error('Error while creating trip', err);
					this.location.back();
				},
			});
		}
	}

	private getTrip(): void {
		this.tripApi.getTrip(this.vehicleId, this.tripId).subscribe({
			next: (value) => {
				this.tripDistance = value.motorwayDriving + value.cityDriving + value.ruralDriving;
				this.tripForm.setValue({
					cityDriving: value.cityDriving,
					description: value.description,
					motorwayDriving: value.motorwayDriving,
					ruralDriving: value.ruralDriving,
				});
			},
			error: (err) => {
				console.error(err);
				this.snackbar.open('Napaka pri pridobivanju vožnje.');
				this.location.back();
			},
		});
	}
}
