import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';

import { ImageUploadComponent } from '../../../../components/image-upload/image-upload.component';
import { CreateEditPetrolStationComponent } from '../create-edit-petrol-station.component';

@Component({
	selector: 'app-create-petrol-station',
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
export class CreatePetrolStationComponent extends CreateEditPetrolStationComponent {
	override savePetrolStation() {
		if (this.petrolStationForm.valid) {
			super.createPetrolStation();
			this.petrolStationApi.createPetrolStation(this.newPetrolStation!).subscribe({
				next: () => {
					this.snackBar.open('Bencinska postaja uspešno ustvarjena.', 'OK');
					this.dialogRef.close(true);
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
