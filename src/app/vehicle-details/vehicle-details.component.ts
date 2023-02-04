import { Component, OnInit } from '@angular/core';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';
import { Vehicle } from '../entities/vehicle';
import { ActivatedRoute, Params } from '@angular/router';
import { animate, state, style, transition, trigger } from '@angular/animations';

@Component({
	selector: 'app-vehicle-details',
	templateUrl: './vehicle-details.component.html',
	styleUrls: ['./vehicle-details.component.scss'],
	animations: [
		trigger('rotate', [
			state('true', style({ transform: 'rotate(180deg)' })),
			state('false', style({ transform: 'rotate(0deg)' })),
			transition('* <=> *', animate('150ms')),
		]),
		trigger('slideInOut', [
			state('void', style({ height: 0, visibility: 'collapse' })),
			state('*', style({ height: '*' })),
			transition(':enter', animate('300ms ease-out')),
			transition(':leave', animate('300ms ease-out')),
		]),
	],
})
export class VehicleDetailsComponent implements OnInit {
	title?: string;
	vehicle?: Vehicle;
	showStats = false;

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
