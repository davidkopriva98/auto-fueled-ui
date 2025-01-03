import { Component, effect, input } from '@angular/core';
import { ManagePetrolStationComponent } from '../manage-petrol-station.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { NgIf } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ImageUploadComponent } from '../../../components/image-upload/image-upload.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { HttpErrorResponse } from '@angular/common/http';
import { PetrolStation } from '../../../entities/petrol-station';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { PageMode } from '../../../helpers/page-mode.enum';

@Component({
    selector: 'app-edit-petrol-station',
    templateUrl: '../manage-petrol-station.component.html',
    styleUrls: ['../manage-petrol-station.component.scss'],
    imports: [
        NavBarComponent,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        NgIf,
        ImageUploadComponent,
        MatButtonModule,
        MatIconModule,
        MatSnackBarModule,
        MatBottomSheetModule,
        MatSlideToggle,
    ]
})
export class EditPetrolStationComponent extends ManagePetrolStationComponent {
	petrolStationId = input.required<number>();
	private originalPetrolStation?: PetrolStation;

	constructor() {
		super();
		this.edit = true;

		effect(
			() => {
				this.pageProperties.set({
					title: 'Uredi bencinsko črpalko',
					forceHide: true,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.CREATE_EDIT_PETROL_STATION,
				});
			},
			{ allowSignalWrites: true },
		);

		effect(() => {
			this.getPetrolStation(this.petrolStationId());
		});
	}

	getPetrolStation(id: number): void {
		this.petrolStationApi.getPetrolStation(id).subscribe({
			next: (response) => {
				this.originalPetrolStation = response;
				this.petrolStationForm.controls.brand.setValue(response.brand!);
				this.image = response.image;
			},
			error: (err: HttpErrorResponse) => {
				this.snackBar.open(`Napaka (${err.status}) pri pridobivanju postaje.`);
				this.location.back();
			},
		});
	}

	override savePetrolStation() {
		if (this.petrolStationForm.valid) {
			super.createPetrolStation();
			this.newPetrolStation!.createdBy = this.originalPetrolStation?.createdBy ?? this.user.email;
			this.petrolStationApi.updatePetrolStation(this.petrolStationId(), this.newPetrolStation!).subscribe({
				next: () => {
					this.location.back();
				},
				error: (err) => {
					this.snackBar.open('Napaka pri shranjevanju.', 'OK');
					console.error('Error while saving petrol station', err);
				},
			});
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
