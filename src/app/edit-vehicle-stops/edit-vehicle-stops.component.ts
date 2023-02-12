import { Component, EventEmitter, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { Consumption } from '../entities/consumption';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CalculateConsumptionService } from '../services/calculate-consumption.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-edit-vehicle-stops',
	templateUrl: './edit-vehicle-stops.component.html',
	styleUrls: ['./edit-vehicle-stops.component.scss'],
})
export class EditVehicleStopsComponent implements OnInit {
	consumptionEntity?: Consumption;
	loading = true;

	requestLitres = new EventEmitter<unknown>();

	private litres = 0;
	private totalPrice = 0;
	private countReceivedLitres = 0;

	private consumptionId?: number;
	private vehicleId?: number;
	private notEditingStops: Map<number, boolean> = new Map<number, boolean>();

	constructor(
		private route: ActivatedRoute,
		private consumptionApi: ConsumptionRestApiService,
		private location: Location,
		private router: Router,
		private snackbar: MatSnackBar,
		private calculateConsumption: CalculateConsumptionService
	) {}

	ngOnInit(): void {
		this.route.params.subscribe((param: Params) => {
			this.vehicleId = param['vehicleId'];
			this.consumptionId = param['consumptionId'];

			this.getConsumption();
		});
	}

	handleLockStatus(status: boolean, id: number): void {
		this.notEditingStops.set(id, status);
	}

	sums(litreAndCost: number[]): void {
		this.countReceivedLitres += 1;
		this.litres += litreAndCost[0];
		this.totalPrice += litreAndCost[1];

		if (this.countReceivedLitres === this.consumptionEntity!.stopDtos.length) {
			if (this.litres != this.consumptionEntity!.sumLitres) {
				//litres were updated, calculate sum litres, sum prices, consumption
				this.consumptionEntity!.sumLitres = this.litres;
				this.consumptionEntity!.sumTotalPrice = this.totalPrice;

				if (!this.consumptionEntity!.firstFuel) {
					this.consumptionEntity!.consumption = this.calculateConsumption.calculate(
						this.consumptionEntity!.tripKilometres!,
						this.litres
					);
				}

				this.consumptionApi.updateConsumption(this.vehicleId!, this.consumptionEntity!).subscribe({
					next: () => {
						this.navigateToNextStep();
					},
					error: (err: HttpErrorResponse) => {
						this.snackbar.open(`Posodabljanje porabe je naletelo na napako (${err.status})`, 'OK');
						console.error('Updating consumption failed.', err);
					},
				});
			} else {
				this.navigateToNextStep();
			}
		}
	}

	next(): void {
		const values = [...this.notEditingStops.values()];
		const allNotEditing = values.every((value) => value);
		if (allNotEditing) {
			this.litres = 0;
			this.countReceivedLitres = 0;
			this.requestLitres.emit();

			//code continues in sumLitres
		} else {
			this.snackbar.open('Najprej shrani vse spremembe.', 'OK');
		}
	}

	private navigateToNextStep(): void {
		const url = this.route.snapshot.url
			.slice(0, -1)
			.map((value) => value.path)
			.concat('consumption')
			.join('/');

		void this.router.navigate([url], { replaceUrl: true });
	}

	private getConsumption(): void {
		this.consumptionApi.getConsumptionsById(this.vehicleId!, this.consumptionId!).subscribe({
			next: (consumptionResponse) => {
				this.consumptionEntity = consumptionResponse;
				consumptionResponse.stopDtos?.forEach((stop) => {
					this.notEditingStops.set(stop.id!, true);
				});
				this.loading = false;
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while retrieving consumption.', err);
				this.snackbar.open(`Napaka med pridobivanjem tankanj (${err.status})`, 'OK');
				this.location.back();
			},
		});
	}
}
