import { Component, OnInit } from '@angular/core';
import { PetrolStation } from '../../entities/petrol-station';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';

@Component({
	selector: 'app-all-petrol-stations',
	templateUrl: './all-petrol-stations.component.html',
	styleUrls: ['./all-petrol-stations.component.scss'],
})
export class AllPetrolStationsComponent implements OnInit {
	petrolStations: PetrolStation[] = [];
	loading = true;
	title = 'Bencinske postaje';

	skeletonPetrolStation = new Array(20);

	constructor(private petrolStationApi: PetrolStationRestApiService) {}

	ngOnInit(): void {
		this.petrolStationApi.getAllPetrolStations().subscribe({
			next: (response) => {
				this.petrolStations = response;
				setTimeout(() => {
					this.loading = false;
				}, 250);
			},
			error: (err) => {
				//TODO
				this.loading = false;
			},
		});
	}
}
