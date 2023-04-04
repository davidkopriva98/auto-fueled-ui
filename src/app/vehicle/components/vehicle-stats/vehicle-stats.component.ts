import { Component, Input, OnInit } from '@angular/core';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { Vehicle } from '../../../entities/vehicle';
import { ConsumptionStatistics } from '../../../entities/consumption-statistics';

@Component({
	selector: 'app-vehicle-stats',
	templateUrl: './vehicle-stats.component.html',
	styleUrls: ['./vehicle-stats.component.scss'],
})
export class VehicleStatsComponent implements OnInit {
	@Input() vehicle?: Vehicle;

	statistics?: ConsumptionStatistics;

	constructor(private consumptionApi: ConsumptionRestApiService) {}

	ngOnInit(): void {
		if (this.vehicle) {
			this.consumptionApi.getConsumptionStatistics(this.vehicle.id!).subscribe({
				next: (stats) => {
					this.statistics = stats;
				},
				error: (err) => {
					console.error('Error while fetching stats', err);
				},
			});
		}
	}
}
