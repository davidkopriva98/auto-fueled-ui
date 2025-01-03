import { Component, effect, inject } from '@angular/core';
import { ManageVehicleComponent } from '../manage-vehicle.component';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { Router } from '@angular/router';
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
    selector: 'app-add-vehicle',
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
export class AddVehicleComponent extends ManageVehicleComponent {
	private snackBar = inject(MatSnackBar);
	private vehicleApi = inject(VehicleRestApiService);
	private router = inject(Router);

	constructor() {
		super();

		effect(
			() => {
				this.pageProperties.set({
					title: 'Dodaj novo vozilo',
					forceHide: true,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.CREATE_EDIT_VEHICLE,
				});
			},
			{ allowSignalWrites: true },
		);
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
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
