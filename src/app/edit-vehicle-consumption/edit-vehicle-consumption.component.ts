import { Component, EventEmitter, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { ActivatedRoute, Params } from '@angular/router';
import { Consumption } from '../entities/consumption';
import { Location } from '@angular/common';
import { ConsumptionForm } from '../entities/consumption-form';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { CalculateConsumptionService } from '../services/calculate-consumption.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { format } from 'date-fns';
import { CreateConsumption } from '../entities/create-consumption';
import { UserService } from '../services/user.service';
import { StopRestApiService } from '../services/stop-rest-api.service';
import { HttpErrorResponse } from '@angular/common/http';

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

	notifyFormIsSet = new EventEmitter<unknown>();

	selectedDrivingModes: string[] = [];
	consumptionForm = new FormGroup<ConsumptionForm>({
		trip: new FormControl(null),
		start: new FormControl(null),
		end: new FormControl(null),
		consumption: new FormControl({ value: null, disabled: true }),
		date: new FormControl(null, { validators: [Validators.required] }),
		motorwayDriving: new FormControl(null),
		cityDriving: new FormControl(null),
		ruralDriving: new FormControl(null),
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
		private stopApi: StopRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		private calculateConsumption: CalculateConsumptionService,
		private snackbar: MatSnackBar,
		private user: UserService
	) {}

	ngOnInit() {
		this.route.params.subscribe((param: Params) => {
			this.vehicleId = param['vehicleId'];
			this.consumptionId = param['consumptionId'];

			this.getConsumption();
		});
	}

	drivingModeChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingModes = event.value;

		this.consumptionForm.controls.normalDriving.setValue(this.selectedDrivingModes.includes('normal'));
		this.consumptionForm.controls.ecoDriving.setValue(this.selectedDrivingModes.includes('eco'));
		this.consumptionForm.controls.stuckInQueues.setValue(this.selectedDrivingModes.includes('queue'));
		this.consumptionForm.controls.spiritedDriving.setValue(this.selectedDrivingModes.includes('spirited'));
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

	startUpdatingConsumption(): void {
		if (this.consumptionForm.valid) {
			const newConsumption = this.createConsumptionEntity();
			console.log(newConsumption);
			/*if (newConsumption.date !== this.originalConsumption!.date) {
				//update also the latest stop
				const originalStop = this.originalConsumption!.stopDtos.find(
					(stop) => stop.date === this.originalConsumption!.date
				);
				if (originalStop) {
					originalStop.date = newConsumption.date;
					this.stopApi.updateStop(this.vehicleId!, originalStop.id!, originalStop).subscribe({
						next: () => {
							this.updateConsumption(newConsumption);
						},
						error: (err: HttpErrorResponse) => {
							console.error('Error while updating date of stop', err);
							this.snackbar.open(`Napaka (${err.status}) med posodabljanjem tankanja`, 'OK');
						},
					});
				} else {
					this.updateConsumption(newConsumption);
				}
			} else {
				this.updateConsumption(newConsumption);
			}*/
		} else {
			this.snackbar.open('Nekatera polja vsebujejo napako.', 'OK');
		}
	}

	private updateConsumption(consumption: CreateConsumption): void {
		this.consumptionApi.updateConsumption(this.vehicleId!, consumption).subscribe({
			next: () => {
				this.location.back();
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while updating consumption', err);
				this.snackbar.open(`Napaka (${err.status}) med posodabljanjem porabe.`, 'OK');
			},
		});
	}

	private createConsumptionEntity(): CreateConsumption {
		let city = undefined;
		let rural = undefined;
		let motorway = undefined;

		if (this.consumptionForm.value.cityDriving) {
			city = Math.round((this.consumptionForm.value.cityDriving * 100) / this.consumptionForm.value.trip!);
		}
		if (this.consumptionForm.value.ruralDriving) {
			rural = Math.round((this.consumptionForm.value.ruralDriving * 100) / this.consumptionForm.value.trip!);
		}
		if (this.consumptionForm.value.motorwayDriving) {
			motorway = Math.round((this.consumptionForm.value.motorwayDriving * 100) / this.consumptionForm.value.trip!);
		}

		const consumption: CreateConsumption = {
			cityDriving: city,
			consumption: this.consumptionForm.controls.consumption.value ?? undefined,
			date: format(this.consumptionForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.consumptionForm.value.description ?? undefined,
			ecoDriving: this.consumptionForm.value.ecoDriving,
			endKilometres: this.consumptionForm.controls.end.value ?? undefined,
			sumLitres: this.originalConsumption!.sumLitres,
			motorwayDriving: motorway,
			normalDriving: this.consumptionForm.value.normalDriving ?? undefined,
			ruralDriving: rural,
			spiritedDriving: this.consumptionForm.value.spiritedDriving,
			startKilometres: this.consumptionForm.controls.start.value ?? undefined,
			stuckInQueues: this.consumptionForm.value.stuckInQueues,
			sumTotalPrice: this.originalConsumption!.sumTotalPrice,
			tripKilometres: this.consumptionForm.controls.trip.value ?? undefined,
			firstFuel: this.consumptionForm.value.firstFuel,
			createdBy: this.originalConsumption!.createdBy,
			modifiedBy: this.user.email!,
		};
		consumption.id = this.consumptionId;
		return consumption;
	}

	private fillFormGroup(): void {
		if (this.isFirstFuel) {
			this.consumptionForm.controls.trip.disable();
			this.consumptionForm.controls.start.disable();
			this.consumptionForm.controls.firstFuel.disable();
		}

		let city = null;
		let rural = null;
		let motorway = null;

		if (this.originalConsumption!.cityDriving && this.originalConsumption!.tripKilometres) {
			city = Math.round((this.originalConsumption!.cityDriving * this.originalConsumption!.tripKilometres) / 100);
		}
		if (this.originalConsumption!.ruralDriving && this.originalConsumption!.tripKilometres) {
			rural = Math.round((this.originalConsumption!.ruralDriving * this.originalConsumption!.tripKilometres) / 100);
		}
		if (this.originalConsumption!.motorwayDriving && this.originalConsumption!.tripKilometres) {
			motorway = Math.round(
				(this.originalConsumption!.motorwayDriving * this.originalConsumption!.tripKilometres) / 100
			);
		}

		this.consumptionForm.setValue({
			trip: this.originalConsumption!.tripKilometres ?? null,
			date: new Date(this.originalConsumption!.date),
			end: this.originalConsumption!.endKilometres,
			consumption: this.originalConsumption!.consumption === undefined ? null : this.originalConsumption!.consumption,
			cityDriving: city,
			description: this.originalConsumption!.description!,
			ecoDriving: this.originalConsumption!.ecoDriving!,
			motorwayDriving: motorway,
			normalDriving: this.originalConsumption!.normalDriving!,
			ruralDriving: rural,
			spiritedDriving: this.originalConsumption!.spiritedDriving!,
			start: this.originalConsumption!.startKilometres ?? null,
			stuckInQueues: this.originalConsumption!.stuckInQueues!,
			firstFuel: this.originalConsumption!.firstFuel,
		});

		if (this.originalConsumption!.ecoDriving) {
			this.selectedDrivingModes.push('eco');
		}
		if (this.originalConsumption!.normalDriving) {
			this.selectedDrivingModes.push('normal');
		}
		if (this.originalConsumption!.stuckInQueues) {
			this.selectedDrivingModes.push('queue');
		}
		if (this.originalConsumption!.spiritedDriving) {
			this.selectedDrivingModes.push('spirited');
		}

		this.notifyFormIsSet.emit();
	}

	private getConsumption(): void {
		this.consumptionApi.getConsumptionsById(this.vehicleId!, this.consumptionId!).subscribe({
			next: (response) => {
				this.originalConsumption = response;
				this.isFirstFuel = response.firstFuel!;
				this.fillFormGroup();
				this.getLatestConsumption();
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open(`Napaka med pridobivanjem porabe (${err.status})`, 'OK');
				console.error('Error while getting consumption', err);
			},
		});
	}

	private getLatestConsumption(): void {
		this.consumptionApi.getLatestConsumptionByVehicleId(this.vehicleId!).subscribe({
			next: (latestConsumption) => {
				this.isLatestConsumption = latestConsumption.id == this.consumptionId;
				if (!this.isLatestConsumption) {
					this.consumptionForm.controls.end.disable();
					this.consumptionForm.controls.trip.disable();
					this.consumptionForm.controls.start.disable();
				}
				this.loading = false;
			},
			error: (err) => {
				console.error('Error while retrieving latest consumption.', err);
				this.snackbar.open(`Napaka med pridobivanjem porabe (${err.status})`, 'OK');
				this.location.back();
			},
		});
	}
}
