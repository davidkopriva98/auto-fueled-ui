import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { ActivatedRoute, Params } from '@angular/router';
import { Consumption } from '../entities/consumption';
import { Location } from '@angular/common';
import { ConsumptionForm } from '../entities/consumption-form';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { CalculateConsumptionService } from '../services/calculate-consumption.service';

@Component({
	selector: 'app-edit-vehicle-consumptionApi',
	templateUrl: './edit-vehicle-consumption.component.html',
	styleUrls: ['./edit-vehicle-consumption.component.scss'],
})
export class EditVehicleConsumptionComponent implements OnInit {
	originalConsumption?: Consumption;
	isLatestConsumption = false;
	isFirstFuel = true;
	loading = true;

	selectedDrivingLocations: string[] = [];
	selectedDrivingModes: string[] = [];
	consumptionForm = new FormGroup<ConsumptionForm>({
		trip: new FormControl(null),
		start: new FormControl(null),
		end: new FormControl(null),
		consumption: new FormControl({ value: null, disabled: true }),
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		motorwayDriving: new FormControl(false, { nonNullable: true }),
		cityDriving: new FormControl(false, { nonNullable: true }),
		ruralDriving: new FormControl(false, { nonNullable: true }),
		stuckInQueues: new FormControl(false, { nonNullable: true }),
		ecoDriving: new FormControl(false, { nonNullable: true }),
		spiritedDriving: new FormControl(false, { nonNullable: true }),
		normalDriving: new FormControl(false, { nonNullable: true }),
		description: new FormControl(null),
		firstFuel: new FormControl(false, { nonNullable: true }),
	});
	private consumptionId?: number;
	private vehicleId?: number;

	constructor(
		private consumptionApi: ConsumptionRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		private calculateConsumption: CalculateConsumptionService
	) {}

	ngOnInit() {
		this.route.params.subscribe((param: Params) => {
			this.vehicleId = param['vehicleId'];
			this.consumptionId = param['consumptionId'];

			this.getConsumption();
		});
	}

	drivingLocationChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingLocations = event.value;

		this.consumptionForm.controls.cityDriving.setValue(this.selectedDrivingLocations.includes('city'));
		this.consumptionForm.controls.ruralDriving.setValue(this.selectedDrivingLocations.includes('rural'));
		this.consumptionForm.controls.motorwayDriving.setValue(this.selectedDrivingLocations.includes('motorway'));
	}

	drivingModeChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingModes = event.value;

		this.consumptionForm.controls.normalDriving.setValue(this.selectedDrivingLocations.includes('normal'));
		this.consumptionForm.controls.ecoDriving.setValue(this.selectedDrivingLocations.includes('eco'));
		this.consumptionForm.controls.stuckInQueues.setValue(this.selectedDrivingLocations.includes('queue'));
		this.consumptionForm.controls.spiritedDriving.setValue(this.selectedDrivingLocations.includes('spirited'));
	}

	calculateKilometres(whichChanged: 'start' | 'end' | 'trip'): void {
		if (!this.isFirstFuel) {
			switch (whichChanged) {
				case 'start':
					this.consumptionForm.controls.trip.setValue(
						this.consumptionForm.value.end! - this.consumptionForm.value.start!
					);
					break;
				case 'end':
					this.consumptionForm.controls.trip.setValue(
						this.consumptionForm.value.end! - this.consumptionForm.value.start!
					);
					break;
				case 'trip':
					this.consumptionForm.controls.end.setValue(
						this.consumptionForm.value.start! + this.consumptionForm.value.trip!
					);
					break;
			}
			this.consumptionForm.controls.consumption.setValue(
				this.calculateConsumption.calculate(this.consumptionForm.value.trip!, this.originalConsumption!.sumLitres)
			);
		}
	}

	updateConsumption(): void {
		//TODO
	}

	private getConsumption(): void {
		this.consumptionApi.getConsumptionsById(this.vehicleId!, this.consumptionId!).subscribe({
			next: (response) => {
				this.originalConsumption = response;

				this.isFirstFuel = response.firstFuel!;
				if (this.isFirstFuel) {
					this.consumptionForm.controls.trip.disable();
					this.consumptionForm.controls.start.disable();
					this.consumptionForm.controls.firstFuel.disable();
				}

				this.consumptionForm.setValue({
					trip: this.originalConsumption.tripKilometres ?? null,
					date: new Date(this.originalConsumption.date),
					end: this.originalConsumption.endKilometres,
					consumption: this.originalConsumption.consumption ?? null,
					cityDriving: this.originalConsumption.cityDriving!,
					description: this.originalConsumption.description!,
					ecoDriving: this.originalConsumption.ecoDriving!,
					motorwayDriving: this.originalConsumption.motorwayDriving!,
					normalDriving: this.originalConsumption.normalDriving!,
					ruralDriving: this.originalConsumption.ruralDriving!,
					spiritedDriving: this.originalConsumption.spiritedDriving!,
					start: this.originalConsumption.startKilometres ?? null,
					stuckInQueues: this.originalConsumption.stuckInQueues!,
					firstFuel: this.originalConsumption.firstFuel,
				});

				if (this.originalConsumption.cityDriving) {
					this.selectedDrivingLocations.push('city');
				}
				if (this.originalConsumption.motorwayDriving) {
					this.selectedDrivingLocations.push('motorway');
				}
				if (this.originalConsumption.ruralDriving) {
					this.selectedDrivingLocations.push('rural');
				}

				if (this.originalConsumption.ecoDriving) {
					this.selectedDrivingModes.push('eco');
				}
				if (this.originalConsumption.normalDriving) {
					this.selectedDrivingModes.push('normal');
				}
				if (this.originalConsumption.stuckInQueues) {
					this.selectedDrivingModes.push('queue');
				}
				if (this.originalConsumption.spiritedDriving) {
					this.selectedDrivingModes.push('spirited');
				}

				console.log(this.selectedDrivingLocations);

				this.getLatestConsumption();
			},
			error: (err) => {
				this.location.back();
				console.error('Error while getting consumption', err);
			},
		});
	}

	private getLatestConsumption(): void {
		this.consumptionApi.getLatestConsumptionByVehicleId(this.vehicleId!).subscribe({
			next: (latestConsumption) => {
				this.isLatestConsumption = latestConsumption.id === this.consumptionId;
				if (!this.isLatestConsumption) {
					this.consumptionForm.controls.end.disable();
					this.consumptionForm.controls.trip.disable();
					this.consumptionForm.controls.start.disable();
				}
				this.loading = false;
			},
			error: (err) => {
				console.error('Error while retrieving latest consumption.', err);
				this.location.back();
			},
		});
	}
}
