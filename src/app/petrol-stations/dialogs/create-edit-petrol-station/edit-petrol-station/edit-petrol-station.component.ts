import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import {
	MAT_DIALOG_DATA,
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';

import { ImageUploadComponent } from '../../../../components/image-upload/image-upload.component';
import { PetrolStation } from '../../../../entities/petrol-station';
import { CreateEditPetrolStationComponent } from '../create-edit-petrol-station.component';

@Component({
	selector: 'app-edit-petrol-station',
	imports: [
		MatDialogTitle,
		MatDialogContent,
		MatButton,
		MatDialogActions,
		MatDialogClose,
		ImageUploadComponent,
		MatError,
		ReactiveFormsModule,
		MatFormField,
		MatInput,
		MatSlideToggle,
		MatLabel,
	],
	templateUrl: '../create-edit-petrol-station.component.html',
	styleUrl: '../create-edit-petrol-station.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditPetrolStationComponent extends CreateEditPetrolStationComponent {
	private originalPetrolStation = inject<PetrolStation>(MAT_DIALOG_DATA);

	constructor() {
		super();
		this.edit.set(true);

		if (this.originalPetrolStation) {
			this.petrolStationForm.controls.brand.setValue(this.originalPetrolStation.brand!);
			this.petrolStationLogo.set(`petrol-station/${this.originalPetrolStation.id}/image`);
		} else {
			this.dialogRef.close(false);
		}
	}

	override savePetrolStation() {
		if (this.petrolStationForm.valid) {
			super.createPetrolStation();
			this.newPetrolStation!.createdBy = this.originalPetrolStation.createdBy! ?? this.userService.user!.email;
			this.petrolStationApi.updatePetrolStation(this.originalPetrolStation.id!, this.newPetrolStation!).subscribe({
				next: () => {
					this.snackBar.open('Bencinska postaja uspešno posodobljena.', 'OK');
					this.dialogRef.close(true);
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
