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

@Component({
	selector: 'app-manage-petrol-station.ts',
	templateUrl: './manage-petrol-station.component.html',
	styleUrls: ['./manage-petrol-station.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		ReactiveFormsModule,
		MatFormFieldModule,
		MatInputModule,
		NgIf,
		ImageUploadComponent,
		MatButtonModule,
		MatIconModule,
	],
})
export class ManagePetrolStationComponent {
	title?: string;
	image: string | ArrayBuffer | null = null;

	petrolStationForm = new FormGroup<PetrolStationForm>({
		brand: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		image: new FormControl(null),
	});
	newPetrolStation?: PetrolStation;

	protected snackBar = inject(MatSnackBar);
	protected petrolStationApi = inject(PetrolStationRestApiService);
	protected location = inject(Location);
	protected user = inject(UserService);

	savePetrolStation(): void {}

	protected createPetrolStation(): void {
		this.newPetrolStation = {
			image: this.petrolStationForm.controls.image.value,
			brand: this.petrolStationForm.controls.brand.value,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
