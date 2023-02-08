import { Component, OnInit } from '@angular/core';
import { ManageVehicleStopComponent } from '../manage-vehicle-stop.component';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { UserService } from '../../services/user.service';
import { NearestFuelPricesRestApiService } from '../../services/nearest-fuel-prices-rest-api.service';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatDialog } from '@angular/material/dialog';

@Component({
	selector: 'app-add-stop',
	templateUrl: '../manage-vehicle-stop.component.html',
	styleUrls: ['../manage-vehicle-stop.component.scss'],
})
export class AddStopComponent extends ManageVehicleStopComponent implements OnInit {
	constructor(
		public override route: ActivatedRoute,
		private location: Location,
		public override snackBar: MatSnackBar,
		private stopApi: StopRestApiService,
		user: UserService,
		fuelPricesApi: NearestFuelPricesRestApiService,
		vehicleApi: VehicleRestApiService,
		bottomSheet: MatBottomSheet,
		dialog: MatDialog
	) {
		super(route, snackBar, user, fuelPricesApi, vehicleApi, bottomSheet, dialog);
	}

	override ngOnInit(): void {
		this.title = 'Vnesi novo točenje';
		super.ngOnInit();
	}

	override saveStop() {
		super.saveStop();
		console.log('part 2', this.stop);
		if (this.stop) {
			this.stopApi.saveStop(this.vehicleId!, this.stop!).subscribe({
				next: (response) => {
					console.log(response);
					this.location.back();
				},
				error: (err: HttpErrorResponse) => {
					this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
					console.warn(err);
				},
			});
		}
	}
}
