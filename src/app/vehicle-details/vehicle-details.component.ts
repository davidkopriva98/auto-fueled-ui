import { Component, OnInit } from '@angular/core';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';
import { Vehicle } from '../entities/vehicle';
import { ActivatedRoute, Params } from '@angular/router';
import { fadeInOut, rotate, slideInOut } from '../animations';

@Component({
	selector: 'app-vehicle-details',
	templateUrl: './vehicle-details.component.html',
	styleUrls: ['./vehicle-details.component.scss'],
	animations: [rotate, slideInOut, fadeInOut],
})
export class VehicleDetailsComponent implements OnInit {
	title?: string;
	vehicle?: Vehicle;
	showStats = false;
	hideDropdownButton = false;

	constructor(private vehicleApi: VehicleRestApiService, private route: ActivatedRoute) {}

	isActive(fragment: string): boolean {
		return window.location.href.includes('/'.concat(fragment));
	}

	drawerOpening(): void {
		this.hideDropdownButton = true;
	}

	drawerClosing(): void {
		this.hideDropdownButton = false;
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
