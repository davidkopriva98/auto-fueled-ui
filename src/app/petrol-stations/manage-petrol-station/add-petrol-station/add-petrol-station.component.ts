import { Component, OnInit } from '@angular/core';
import { ManagePetrolStationComponent } from '../manage-petrol-station.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PetrolStationRestApiService } from '../../../services/petrol-station-rest-api.service';
import { Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-add-petrol-station',
	templateUrl: '../manage-petrol-station.component.html',
	styleUrls: ['../manage-petrol-station.component.scss'],
})
export class AddPetrolStationComponent extends ManagePetrolStationComponent implements OnInit {
	constructor(
		private snackBar: MatSnackBar,
		private petrolStationApi: PetrolStationRestApiService,
		private location: Location
	) {
		super();
	}

	ngOnInit() {
		this.title = 'Dodaj novo bencinsko črpalko';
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
			this.snackBar.open('Nepopolni podatki.', 'OK', { duration: 2500 });
		}
	}
}
