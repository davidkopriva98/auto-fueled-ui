import { Component, OnInit } from '@angular/core';
import { ManageVehicleComponent } from '../manage-vehicle.component';
import { ActivatedRoute, Params } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { Location } from '@angular/common';
import { UserService } from '../../services/user.service';
import { Vehicle } from '../../entities/vehicle';

@Component({
	selector: 'app-edit-vehicle',
	templateUrl: '../manage-vehicle.component.html',
	styleUrls: ['../manage-vehicle.component.scss'],
})
export class EditVehicleComponent extends ManageVehicleComponent implements OnInit {
	vehicleId?: number;
	oldVehicle?: Vehicle;

	constructor(
		private snackBar: MatSnackBar,
		private vehicleApi: VehicleRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		user: UserService
	) {
		super(user);
	}

	override ngOnInit() {
		this.route.params.subscribe((param: Params) => {
			this.vehicleApi.getVehicle(param['vehicleId']).subscribe({
				next: (response) => {
					this.vehicleId = response.id;
					this.oldVehicle = response;
					this.title = `Uredi vozilo ${response.make} ${response.model}`;
					this.vehicleForm.controls.image.setValue(response.image);
					this.vehicleForm.controls.make.setValue(response.make);
					this.vehicleForm.controls.model.setValue(response.model);
					this.vehicleForm.controls.fuelType.setValue(response.fuelType ?? null);
					this.image = response.image;
				},
			});
		});
		super.ngOnInit();
	}

	override saveVehicle() {
		if (this.vehicleForm.valid) {
			super.createVehicleEntity();
			this.newVehicle!.id = this.vehicleId;
			this.newVehicle!.createdBy = this.oldVehicle!.createdBy;
			this.vehicleApi.updateVehicle(this.newVehicle!).subscribe({
				next: () => {
					this.location.back();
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
