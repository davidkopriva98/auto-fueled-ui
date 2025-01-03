import { Component, effect } from '@angular/core';
import { ManagePetrolStationComponent } from '../manage-petrol-station.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ImageUploadComponent } from '../../../components/image-upload/image-upload.component';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { PageMode } from '../../../helpers/page-mode.enum';

@Component({
    selector: 'app-add-petrol-station',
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
export class AddPetrolStationComponent extends ManagePetrolStationComponent {
	constructor() {
		super();
		effect(
			() => {
				this.pageProperties.set({
					title: 'Dodaj novo bencinsko črpalko',
					forceHide: true,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.CREATE_EDIT_PETROL_STATION,
				});
			},
			{ allowSignalWrites: true },
		);
	}

	override savePetrolStation() {
		if (this.petrolStationForm.valid) {
			super.createPetrolStation();
			this.petrolStationApi.createPetrolStation(this.newPetrolStation!).subscribe({
				next: () => {
					this.location.back();
				},
				error: (err: HttpErrorResponse) => {
					this.snackBar.open(`Napaka pri shranjevanju (${err.status}).`, 'OK');
					console.error('Error while saving petrol station', err);
				},
			});
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK');
		}
	}
}
