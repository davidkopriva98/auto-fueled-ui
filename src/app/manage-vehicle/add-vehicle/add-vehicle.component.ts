import { Component, OnInit } from '@angular/core';
import { ManageVehicleComponent } from '../manage-vehicle.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
	selector: 'app-add-vehicle',
	templateUrl: '../manage-vehicle.component.html',
	styleUrls: ['../manage-vehicle.component.scss'],
})
export class AddVehicleComponent extends ManageVehicleComponent implements OnInit {
	constructor(
		private snackBar: MatSnackBar,
		private vehicleApi: VehicleRestApiService,
		private router: Router,
		user: UserService
	) {
		super(user);
	}

	override ngOnInit() {
		this.title = 'Dodaj novo vozilo';
		super.ngOnInit();
	}

	override saveVehicle() {
		if (this.vehicleForm.valid) {
			super.createVehicleEntity();
			this.vehicleApi.createVehicle(this.newVehicle!).subscribe({
				next: () => {
					void this.router.navigate(['..']);
				},
				error: (err) => {
					this.snackBar.open('Napaka pri shranjevanju.', 'OK');
					console.error('Error while saving vehicle', err);
				},
			});
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK', { duration: 2500 });
		}
	}
}
