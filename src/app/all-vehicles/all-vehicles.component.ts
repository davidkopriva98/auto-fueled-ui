import { Component, OnInit } from '@angular/core';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';
import { Vehicle } from '../entities/vehicle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-all-vehicles',
	templateUrl: './all-vehicles.component.html',
	styleUrls: ['./all-vehicles.component.scss'],
})
export class AllVehiclesComponent implements OnInit {
	vehicles: Vehicle[] = [];
	loading = true;
	displayError?: number;

	skeletonVehicles = new Array(20);

	constructor(private vehiclesApi: VehicleRestApiService, private snackbar: MatSnackBar) {}
	ngOnInit(): void {
		this.vehiclesApi.getAllVehicles().subscribe({
			next: (response) => {
				setTimeout(() => {
					this.loading = false;
				}, 250);
				this.vehicles = response;
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching vehicles', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem vozil.`, 'OK');
				this.loading = false;
				this.displayError = err.status;
			},
		});
	}
}
