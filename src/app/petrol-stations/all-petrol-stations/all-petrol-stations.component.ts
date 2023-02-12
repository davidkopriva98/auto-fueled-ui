import { Component, OnInit } from '@angular/core';
import { PetrolStation } from '../../entities/petrol-station';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-all-petrol-stations',
	templateUrl: './all-petrol-stations.component.html',
	styleUrls: ['./all-petrol-stations.component.scss'],
})
export class AllPetrolStationsComponent implements OnInit {
	petrolStations: PetrolStation[] = [];
	loading = true;

	skeletonPetrolStation = new Array(20);

	constructor(
		private petrolStationApi: PetrolStationRestApiService,
		private snackbar: MatSnackBar,
		private location: Location
	) {}

	ngOnInit(): void {
		this.petrolStationApi.getAllPetrolStations().subscribe({
			next: (response) => {
				this.petrolStations = response;
				setTimeout(() => {
					this.loading = false;
				}, 250);
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching petrol stations', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem bencinskih postaj.`, 'OK');
				this.location.back();
			},
		});
	}
}
