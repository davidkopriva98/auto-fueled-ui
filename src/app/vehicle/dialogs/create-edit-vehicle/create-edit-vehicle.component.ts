import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatOption } from '@angular/material/autocomplete';
import { MatButton } from '@angular/material/button';
import {
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';

import { ImageUploadComponent } from '../../../components/image-upload/image-upload.component';
import { FuelType } from '../../../entities/fuel-type';
import { StoredFile } from '../../../entities/stored-file';
import { Vehicle } from '../../../entities/vehicle';
import { VehicleForm } from '../../../entities/vehicle-form';
import { UserService } from '../../../services/user.service';

@Component({
	selector: 'app-create-edit-vehicle',
	imports: [
		MatDialogContent,
		ImageUploadComponent,
		MatError,
		MatFormField,
		MatInput,
		MatLabel,
		MatOption,
		MatSelect,
		MatSlideToggle,
		ReactiveFormsModule,
		MatButton,
		MatDialogClose,
		MatDialogTitle,
		MatDialogActions,
	],
	templateUrl: './create-edit-vehicle.component.html',
	styleUrl: './create-edit-vehicle.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateEditVehicleComponent {
	oldImage?: StoredFile;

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
	protected readonly edit = signal(false);
	protected dialogRef = inject<MatDialogRef<CreateEditVehicleComponent>>(MatDialogRef);
	private userService = inject(UserService);

	constructor() {
		this.vehicleForm.controls.newImage.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.vehicleForm.controls.replaceImage.enable();
			this.vehicleForm.controls.replaceImage.setValue(true);
		});
	}

	saveVehicle(): void {
		//Needs to be overridden
	}

	protected createVehicleEntity(): void {
		this.newVehicle = {
			newImage: this.vehicleForm.controls.newImage.value,
			replaceImage: this.vehicleForm.controls.replaceImage.value,
			make: this.vehicleForm.controls.make.value.trim(),
			model: this.vehicleForm.controls.model.value.trim(),
			fuelType: this.vehicleForm.controls.fuelType.value ?? undefined,
			createdBy: this.userService.user!.email,
			modifiedBy: this.userService.user!.email,
		};
	}
}
