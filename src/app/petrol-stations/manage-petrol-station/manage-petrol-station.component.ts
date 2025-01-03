import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PetrolStation } from '../../entities/petrol-station';
import { PetrolStationForm } from '../../entities/petrol-station-form';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ImageUploadComponent } from '../../components/image-upload/image-upload.component';
import { Location, NgIf } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { UserService } from '../../services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BaseComponent } from '../../helpers/base-component';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';

@Component({
    selector: 'app-manage-petrol-station.ts',
    templateUrl: './manage-petrol-station.component.html',
    styleUrls: ['./manage-petrol-station.component.scss'],
    imports: [
        NavBarComponent,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        NgIf,
        ImageUploadComponent,
        MatButtonModule,
        MatIconModule,
        MatSlideToggle,
    ]
})
export class ManagePetrolStationComponent extends BaseComponent {
	image?: string | ArrayBuffer;
	edit = false;

	petrolStationForm = new FormGroup<PetrolStationForm>({
		brand: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		newImage: new FormControl(undefined, { nonNullable: true }),
		replaceImage: new FormControl({ value: false, disabled: true }, { nonNullable: true }),
	});
	newPetrolStation?: PetrolStation;

	protected snackBar = inject(MatSnackBar);
	protected petrolStationApi = inject(PetrolStationRestApiService);
	protected location = inject(Location);
	protected user = inject(UserService);
	private navBarProperties = inject(NavBarPropertiesService);

	constructor() {
		super();
		this.petrolStationForm.controls.newImage.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.petrolStationForm.controls.replaceImage.enable();
			this.petrolStationForm.controls.replaceImage.setValue(true);
		});
		this.navBarProperties.onSaveButtonClick.pipe(takeUntilDestroyed()).subscribe(() => this.savePetrolStation());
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
