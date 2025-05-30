import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
	MatDialogActions,
	MatDialogClose,
	MatDialogContent,
	MatDialogRef,
	MatDialogTitle,
} from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';
import { ImageUploadComponent } from '../../../components/image-upload/image-upload.component';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { PetrolStationForm } from '../../../entities/petrol-station-form';
import { PetrolStation } from '../../../entities/petrol-station';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PetrolStationRestApiService } from '../../../services/petrol-station-rest-api.service';
import { UserService } from '../../../services/user.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AfNavbarService } from '../../../shared/services/af-navbar.service';
import { StoredFile } from '../../../entities/stored-file';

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
	protected user = inject(UserService);
	private afNavbar = inject(AfNavbarService);

	constructor() {
		this.petrolStationForm.controls.newImage.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.petrolStationForm.controls.replaceImage.enable();
			this.petrolStationForm.controls.replaceImage.setValue(true);
		});
		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.savePetrolStation());
	}

	savePetrolStation(): void {}

	protected createPetrolStation(): void {
		this.newPetrolStation = {
			newImage: this.petrolStationForm.controls.newImage.value,
			replaceImage: this.petrolStationForm.controls.replaceImage.value,
			brand: this.petrolStationForm.controls.brand.value,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
