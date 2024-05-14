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
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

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
		MatSlideToggle,
	],
})
export class ManageVehicleComponent implements OnInit {
	title?: string;
	image?: string | ArrayBuffer;
	readonly fuels: FuelType[] = [
		{ code: 'petrol', name: 'Bencin' },
		{ code: 'diesel', name: 'Dizel' },
		{ code: 'other', name: 'Ostalo' },
	];
	vehicleForm = new FormGroup<VehicleForm>({
		make: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		model: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		newImage: new FormControl(undefined, { nonNullable: true }),
		replaceImage: new FormControl({ value: false, disabled: true }, { nonNullable: true }),
		fuelType: new FormControl(null),
	});
	newVehicle?: Vehicle;
	protected edit = false;

	constructor(private user: UserService) {
		this.vehicleForm.controls.newImage.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.vehicleForm.controls.replaceImage.enable();
			this.vehicleForm.controls.replaceImage.setValue(true);
		});
	}

	ngOnInit(): void {}

	saveVehicle(): void {}

	protected createVehicleEntity(): void {
		this.newVehicle = {
			newImage: this.vehicleForm.controls.newImage.value,
			replaceImage: this.vehicleForm.controls.replaceImage.value,
			make: this.vehicleForm.controls.make.value.trim(),
			model: this.vehicleForm.controls.model.value.trim(),
			fuelType: this.vehicleForm.controls.fuelType.value ?? undefined,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
