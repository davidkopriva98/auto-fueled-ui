import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PetrolStation } from '../../entities/petrol-station';
import { PetrolStationForm } from '../../entities/petrol-station-form';

@Component({
	selector: 'app-manage-petrol-station.ts',
	templateUrl: './manage-petrol-station.component.html',
	styleUrls: ['./manage-petrol-station.component.scss'],
})
export class ManagePetrolStationComponent {
	title?: string;
	image: string | ArrayBuffer | null = null;

	petrolStationForm = new FormGroup<PetrolStationForm>({
		brand: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		image: new FormControl(null),
	});

	newPetrolStation?: PetrolStation;

	savePetrolStation(): void {}

	protected createPetrolStation(): void {
		this.newPetrolStation = {
			image: this.petrolStationForm.controls.image.value,
			brand: this.petrolStationForm.controls.brand.value,
		};
	}
}
