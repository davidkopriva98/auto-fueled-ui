import { Component, effect, inject, input, numberAttribute } from '@angular/core';
import { ManageVehicleComponent } from '../manage-vehicle.component';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { Location } from '@angular/common';
import { Vehicle } from '../../../entities/vehicle';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ImageUploadComponent } from '../../../components/image-upload/image-upload.component';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { PageMode } from '../../../helpers/page-mode.enum';

@Component({
    selector: 'app-edit-vehicle',
    templateUrl: '../manage-vehicle.component.html',
    styleUrls: ['../manage-vehicle.component.scss'],
    imports: [
        NavBarComponent,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        ImageUploadComponent,
        MatButtonModule,
        MatIconModule,
        MatSnackBarModule,
        MatBottomSheetModule,
        MatSlideToggle,
    ]
})
export class EditVehicleComponent extends ManageVehicleComponent {
	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	oldVehicle?: Vehicle;

	private snackBar = inject(MatSnackBar);
	private vehicleApi = inject(VehicleRestApiService);
	private location = inject(Location);

	constructor() {
		super();
		this.edit = true;
		effect(
			() => {
				this.pageProperties.set({
					title: 'Uredi vozilo',
					forceHide: true,
					mode: 'all-vehicles',
					vehicleId: this.vehicleId(),
					pageMode: PageMode.CREATE_EDIT_VEHICLE,
				});
				this.getVehicle(this.vehicleId());
			},
			{ allowSignalWrites: true },
		);
	}

	getVehicle(id: number): void {
		this.vehicleApi.getVehicle(id, true).subscribe({
			next: (response) => {
				this.oldVehicle = response;

				this.vehicleForm.controls.make.setValue(response.make);
				this.vehicleForm.controls.model.setValue(response.model);
				this.vehicleForm.controls.fuelType.setValue(response.fuelType ?? null);
				this.image = response.image;
			},
		});
	}

	override saveVehicle() {
		if (this.vehicleForm.valid) {
			super.createVehicleEntity();
			this.newVehicle!.id = this.vehicleId();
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
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
