import { Component, OnInit } from '@angular/core';
import { Consumption } from '../entities/consumption';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { AddStopConsumptionBottomSheetComponent } from '../components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { StopRestApiService } from '../services/stop-rest-api.service';
import { Stop } from '../entities/stop';

@Component({
	selector: 'app-vehicle-consumption',
	templateUrl: './vehicle-consumption.component.html',
	styleUrls: ['./vehicle-consumption.component.scss'],
})
export class VehicleConsumptionComponent implements OnInit {
	loadingConsumptions = true;
	loadingStops = true;
	consumptions: Consumption[] = [];
	danglingStops: Stop[] = [];
	skeletonFuels = new Array(20);

	private vehicleId?: number;

	constructor(
		private consumptionRestApi: ConsumptionRestApiService,
		private stopRestApi: StopRestApiService,
		private route: ActivatedRoute,
		private bottomSheet: MatBottomSheet
	) {}
	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
		this.stopRestApi.getDanglingStop(this.vehicleId!).subscribe({
			next: (response) => {
				this.danglingStops = response;
				this.loadingStops = false;
			},
			error: (err) => {
				this.loadingStops = false;
				console.warn(err);
			},
		});
		this.consumptionRestApi.getAllConsumptionsByVehicleId(this.vehicleId!).subscribe({
			next: (response) => {
				setTimeout(() => {
					this.loadingConsumptions = false;
				}, 250);
				this.consumptions = response;
			},
			error: (err) => {
				console.warn(err);
				this.loadingConsumptions = false;
			},
		});
	}

	getConsumptionByIndex(index: number): number | undefined {
		return this.consumptions[index + 1]?.consumption;
	}

	openBottomSheet(): void {
		const allLitres = this.danglingStops.map((stop) => stop.litres);
		let sumLitres = 0;
		if (allLitres.length > 0) {
			sumLitres = allLitres.reduce((sum, currentValue) => sum + currentValue);
		}

		this.bottomSheet.open(AddStopConsumptionBottomSheetComponent, {
			data: { id: this.vehicleId, danglingStopsLitres: sumLitres },
		});
	}
}
