import { Component, OnInit } from '@angular/core';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';
import { Vehicle } from '../entities/vehicle';
import { ActivatedRoute, Params } from '@angular/router';

@Component({
	selector: 'app-vehicle-details',
	templateUrl: './vehicle-details.component.html',
	styleUrls: ['./vehicle-details.component.scss'],
})
export class VehicleDetailsComponent implements OnInit {
	title?: string;
	vehicle?: Vehicle;

	constructor(private vehicleApi: VehicleRestApiService, private route: ActivatedRoute) {}

	isActive(fragment: string): boolean {
		return window.location.href.includes('/'.concat(fragment));
	}

	ngOnInit(): void {
		this.route.params.subscribe((param: Params) => {
			this.vehicleApi.getVehicle(param['vehicleId']).subscribe({
				next: (response) => {
					this.vehicle = response;
					this.title = `${this.vehicle.make} ${this.vehicle.model}`;
				},
			});
		});
	}
}
