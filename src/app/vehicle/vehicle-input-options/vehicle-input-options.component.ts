import { Component, OnInit } from '@angular/core';
import { DrawerLinks } from '../../helpers/drawer-links';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { ActivatedRoute } from '@angular/router';

@Component({
	selector: 'app-vehicle-input-options',
	templateUrl: './vehicle-input-options.component.html',
	styleUrls: ['./vehicle-input-options.component.scss'],
})
export class VehicleInputOptionsComponent implements OnInit {
	title?: string;
	vehicleId?: number;
	protected readonly DrawerLinks = DrawerLinks;

	constructor(private vehicleApi: VehicleRestApiService, private route: ActivatedRoute) {}

	ngOnInit() {
		this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;

		this.vehicleApi.getVehicle(this.vehicleId).subscribe({
			next: (response) => {
				this.title = `${response.make} ${response.model}`;
			},
		});
	}
}
