import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { VehicleForm } from '../entities/vehicle-form';
import { Vehicle } from '../entities/vehicle';
import { UserService } from '../services/user.service';

@Component({
	selector: 'app-manage-vehicle',
	templateUrl: './manage-vehicle.component.html',
	styleUrls: ['./manage-vehicle.component.scss'],
})
export class ManageVehicleComponent implements OnInit {
	title?: string;
	image: string | ArrayBuffer | null = null;

	vehicleForm = new FormGroup<VehicleForm>({
		make: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		model: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		image: new FormControl(null),
	});

	newVehicle?: Vehicle;

	constructor(private user: UserService) {}

	ngOnInit(): void {}

	saveVehicle(): void {}

	protected createVehicleEntity(): void {
		this.newVehicle = {
			image: this.vehicleForm.controls.image.value,
			make: this.vehicleForm.controls.make.value.trim(),
			model: this.vehicleForm.controls.model.value.trim(),
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
