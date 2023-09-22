import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserService } from '../../../services/user.service';
import { HttpErrorResponse } from '@angular/common/http';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { Location, NgIf } from '@angular/common';
import { ManageVehicleStopComponent } from '../manage-vehicle-stop.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { InputLocationComponent } from '../../components/input-location/input-location.component';
import { InputLitresComponent } from '../../components/input-litres/input-litres.component';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

@Component({
	selector: 'app-add-vehicle-stop',
	templateUrl: '../manage-vehicle-stop.component.html',
	styleUrls: ['../manage-vehicle-stop.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		ReactiveFormsModule,
		LabelManageComponent,
		InputDateComponent,
		InputLitresComponent,
		InputLocationComponent,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogModule,
		MtxLoaderModule,
		NgIf,
	],
})
export class AddVehicleStopComponent extends ManageVehicleStopComponent implements OnInit {
	constructor(
		route: ActivatedRoute,
		snackBar: MatSnackBar,
		user: UserService,
		private stopApi: StopRestApiService,
		private location: Location
	) {
		super(route, snackBar, user);
		this.title.set('Vnesi novo točenje');
	}

	override saveStop(): void {
		if (this.stopForm.valid) {
			this.prepareStopEntity();
			if (this.stop) {
				this.savingInProgress.set(true);
				this.stopApi.saveStop(this.vehicleId!, this.stop!).subscribe({
					next: (response) => {
						this.location.back();
					},
					error: (err: HttpErrorResponse) => {
						this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
						console.warn(err);
					},
				});
			}
		} else {
			this.triggerErrors.emit();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}
}
