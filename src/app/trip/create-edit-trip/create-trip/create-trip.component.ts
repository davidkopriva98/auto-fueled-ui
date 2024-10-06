import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TripRestApiService } from '../../services/trip-rest-api.service';
import { NgIf } from '@angular/common';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { TextFieldModule } from '@angular/cdk/text-field';
import { InputDrivingLocationComponent } from '../../../fuel/components/input-driving-location/input-driving-location.component';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { CreateEditTripComponent } from '../create-edit-trip.component';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-create-trip',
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
export class CreateTripComponent extends CreateEditTripComponent {
	private tripApi = inject(TripRestApiService);

	constructor() {
		super();
		this.subtitle.set('Ustvari vožnjo');
	}

	override save(): void {
		super.save();
		if (this.entityToSend != undefined) {
			this.tripApi.createNewTrip(this.vehicleId(), this.entityToSend).subscribe({
				next: () => {
					this.location.back();
				},
				error: (err) => {
					this.snackbar.open(`Napaka med ustvarjanjem poti (${err.status})`, 'OK');
					console.error('Error while creating trip', err);
					this.location.back();
				},
			});
		}
	}
}
