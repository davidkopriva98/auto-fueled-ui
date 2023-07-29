import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehicleForm } from '../../entities/vehicle-form';
import { Vehicle } from '../../entities/vehicle';
import { UserService } from '../../services/user.service';
import { FuelType } from '../../entities/fuel-type';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ImageUploadComponent } from '../../components/image-upload/image-upload.component';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { NgFor, NgIf } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-manage-vehicle',
	templateUrl: './manage-vehicle.component.html',
	styleUrls: ['./manage-vehicle.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		ReactiveFormsModule,
		MatFormFieldModule,
		MatInputModule,
		NgIf,
		MatSelectModule,
		NgFor,
		MatOptionModule,
		ImageUploadComponent,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule,
		MatBottomSheetModule,
	],
})
export class ManageVehicleComponent implements OnInit {
	title?: string;
	image: string | ArrayBuffer | null = null;

	readonly fuels: FuelType[] = [
		{ code: 'petrol', name: 'Bencin' },
		{ code: 'diesel', name: 'Dizel' },
		{ code: 'other', name: 'Ostalo' },
	];

	vehicleForm = new FormGroup<VehicleForm>({
		make: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		model: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		image: new FormControl(null),
		fuelType: new FormControl(null),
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
			fuelType: this.vehicleForm.controls.fuelType.value ?? undefined,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
