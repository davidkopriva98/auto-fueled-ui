import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '../../../services/user.service';
import { HttpErrorResponse } from '@angular/common/http';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { Location } from '@angular/common';
import { ManageVehicleStopComponent } from '../manage-vehicle-stop.component';

@Component({
	selector: 'app-add-vehicle-stop',
	templateUrl: '../manage-vehicle-stop.component.html',
	styleUrls: ['../manage-vehicle-stop.component.scss'],
})
export class AddVehicleStopComponent extends ManageVehicleStopComponent implements OnInit, OnDestroy {
	constructor(
		route: ActivatedRoute,
		snackBar: MatSnackBar,
		user: UserService,
		private stopApi: StopRestApiService,
		private location: Location
	) {
		super(route, snackBar, user);
	}

	override saveStop(): void {
		if (this.stopForm.valid) {
			this.prepareStopEntity();
			if (this.stop) {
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
