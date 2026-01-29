import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';

import { ImageUploadComponent } from '../../../components/image-upload/image-upload.component';
import { PetrolStation } from '../../../entities/petrol-station';
import { PetrolStationForm } from '../../../entities/petrol-station-form';
import { StoredFile } from '../../../entities/stored-file';
import { PetrolStationRestApiService } from '../../../services/petrol-station-rest-api.service';
import { UserService } from '../../../services/user.service';
import { AfNavbarService } from '../../../shared/services/af-navbar.service';

@Component({
	selector: 'app-create-edit-petrol-station',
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
	templateUrl: './create-edit-petrol-station.component.html',
	styleUrl: './create-edit-petrol-station.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'af-dialog' },
})
export class CreateEditPetrolStationComponent {
	oldImage?: StoredFile;
	edit = signal(false);

	petrolStationForm = new FormGroup<PetrolStationForm>({
		brand: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		newImage: new FormControl(undefined, { nonNullable: true }),
		replaceImage: new FormControl({ value: false, disabled: true }, { nonNullable: true }),
	});
	newPetrolStation?: PetrolStation;

	protected snackBar = inject(MatSnackBar);
	protected dialogRef = inject<MatDialogRef<CreateEditPetrolStationComponent>>(MatDialogRef);
	protected petrolStationApi = inject(PetrolStationRestApiService);
	protected userService = inject(UserService);
	private afNavbar = inject(AfNavbarService);

	constructor() {
		this.petrolStationForm.controls.newImage.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.petrolStationForm.controls.replaceImage.enable();
			this.petrolStationForm.controls.replaceImage.setValue(true);
		});
		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.savePetrolStation());
	}

	savePetrolStation(): void {
		//Needs to be overridden
	}

	protected createPetrolStation(): void {
		this.newPetrolStation = {
			newImage: this.petrolStationForm.controls.newImage.value,
			replaceImage: this.petrolStationForm.controls.replaceImage.value,
			brand: this.petrolStationForm.controls.brand.value,
			createdBy: this.userService.user!.email,
			modifiedBy: this.userService.user!.email,
		};
	}
}
