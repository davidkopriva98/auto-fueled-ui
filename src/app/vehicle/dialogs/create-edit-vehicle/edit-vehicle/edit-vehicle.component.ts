import { DIALOG_DATA } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatOption } from '@angular/material/autocomplete';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { getTime, parseISO } from 'date-fns';

import { ImageUploadComponent } from '../../../../components/image-upload/image-upload.component';
import { Vehicle } from '../../../../entities/vehicle';
import { VehicleRestApiService } from '../../../services/vehicle-rest-api.service';
import { CreateEditVehicleComponent } from '../create-edit-vehicle.component';

@Component({
	selector: 'app-edit-vehicle',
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
	templateUrl: '../create-edit-vehicle.component.html',
	styleUrl: '../create-edit-vehicle.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditVehicleComponent extends CreateEditVehicleComponent {
	vehicleId = inject<number>(DIALOG_DATA);
	oldVehicle?: Vehicle;
	private snackBar = inject(MatSnackBar);
	private vehicleApi = inject(VehicleRestApiService);

	constructor() {
		super();
		this.edit.set(true);

		if (this.vehicleId) {
			this.vehicleApi.getVehicle(this.vehicleId, true).subscribe((vehicle) => {
				this.oldVehicle = vehicle;
				this.vehicleImage.set(`vehicle/${this.vehicleId}/image?v=${getTime(parseISO(this.oldVehicle.modifiedAt!))}`);
				if (this.oldVehicle) {
					this.vehicleForm.controls.make.setValue(this.oldVehicle.make);
					this.vehicleForm.controls.model.setValue(this.oldVehicle.model);
					this.vehicleForm.controls.fuelType.setValue(this.oldVehicle.fuelType ?? null);
				} else {
					this.dialogRef.close(false);
				}
			});
		} else {
			this.dialogRef.close(false);
		}
	}

	override saveVehicle() {
		if (this.vehicleForm.valid) {
			super.createVehicleEntity();
			this.newVehicle!.id = this.oldVehicle!.id;
			this.newVehicle!.createdBy = this.oldVehicle!.createdBy;
			this.vehicleApi.updateVehicle(this.newVehicle!).subscribe({
				next: () => {
					this.snackBar.open('Vozilo uspešno posodobljeno.', 'OK');
					this.dialogRef.close(true);
				},
				error: (err) => {
					this.snackBar.open('Napaka pri shranjevanju.', 'OK');
					console.error('Error while saving vehicle', err);
				},
			});
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
