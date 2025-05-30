import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FuelType } from '../../../entities/fuel-type';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehicleForm } from '../../../entities/vehicle-form';
import { Vehicle } from '../../../entities/vehicle';
import { UserService } from '../../../services/user.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { ImageUploadComponent } from '../../../components/image-upload/image-upload.component';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatButton } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { MatOption } from '@angular/material/autocomplete';
import { MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { StoredFile } from '../../../entities/stored-file';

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
	private user = inject(UserService);

	constructor() {
		this.vehicleForm.controls.newImage.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.vehicleForm.controls.replaceImage.enable();
			this.vehicleForm.controls.replaceImage.setValue(true);
		});
	}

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
