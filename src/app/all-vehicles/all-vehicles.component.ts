import { Component, OnInit } from '@angular/core';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';
import { Vehicle } from '../entities/vehicle';

@Component({
	selector: 'app-all-vehicles',
	templateUrl: './all-vehicles.component.html',
	styleUrls: ['./all-vehicles.component.scss'],
})
export class AllVehiclesComponent implements OnInit {
	vehicles: Vehicle[] = [];
	loading = true;

	skeletonVehicles = new Array(20);

	constructor(private vehiclesApi: VehicleRestApiService) {}
	ngOnInit(): void {
		this.vehiclesApi.getAllVehicles().subscribe({
			next: (response) => {
				setTimeout(() => {
					this.loading = false;
				}, 250);
				this.vehicles = response;
			},
			error: (err) => {
				//TODO
				this.loading = false;
			},
		});
	}
}
