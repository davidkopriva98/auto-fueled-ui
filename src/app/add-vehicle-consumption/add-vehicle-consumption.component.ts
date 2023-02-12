import { Component, EventEmitter, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ConsumptionAndStopForm } from '../entities/consumption-and-stop-form';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Consumption } from '../entities/consumption';
import { format } from 'date-fns';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { Location } from '@angular/common';
import { StopRestApiService } from '../services/stop-rest-api.service';
import { Stop } from '../entities/stop';
import { roundTo } from 'round-to';
import { PetrolStation } from '../entities/petrol-station';
import { Country } from '../entities/country';
import { UserService } from '../services/user.service';
import { CreateConsumption } from '../entities/create-consumption';
import { CalculateConsumptionService } from '../services/calculate-consumption.service';

@Component({
	selector: 'app-manage-vehicle-fuellll',
	templateUrl: './add-vehicle-consumption.component.html',
	styleUrls: ['./add-vehicle-consumption.component.scss'],
	animations: [
		trigger('slideVertical', [
			state('*', style({ height: 0, visibility: 'hidden', overflow: 'hidden' })),
			state('show', style({ height: '*' })),
			transition('* => *', [animate('300ms cubic-bezier(0.25, 0.8, 0.25, 1)')]),
		]),
	],
})
export class AddVehicleConsumptionComponent implements OnInit {
	enterTripKilometres = false;
	forceFirstFuel = false;
	hideStartKilometres = true;
	firstFullFueling = false;
	consumptionStopForm = new FormGroup<ConsumptionAndStopForm>({
		trip: new FormControl(null),
		start: new FormControl(null),
		end: new FormControl(null),
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		litres: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		totalPrice: new FormControl(null),
		pricePerLitre: new FormControl(null),
		location: new FormControl(null),
		lat: new FormControl(null),
		lon: new FormControl(null),
		motorwayDriving: new FormControl(false, { nonNullable: true }),
		cityDriving: new FormControl(false, { nonNullable: true }),
		ruralDriving: new FormControl(false, { nonNullable: true }),
		stuckInQueues: new FormControl(false, { nonNullable: true }),
		ecoDriving: new FormControl(false, { nonNullable: true }),
		spiritedDriving: new FormControl(false, { nonNullable: true }),
		normalDriving: new FormControl(false, { nonNullable: true }),
		description: new FormControl(null),
		petrolStation: new FormControl<PetrolStation | null>(null),
		countryCode: new FormControl<Country | null>(null),
	});

	consumptionFormControl = new FormControl<number | null>({ value: null, disabled: true });

	selectedDrivingLocations: string[] = [];
	selectedDrivingModes: string[] = [];
	previousFuel?: Consumption;
	triggerErrors = new EventEmitter<unknown>();
	protected danglingStops: Stop[] = [];
	protected sumLitres?: number;
	private vehicleId?: number;
	private consumption?: CreateConsumption;
	private stop?: Stop;
	private sumDanglingLitres = 0;

	constructor(
		private consumptionRestApi: ConsumptionRestApiService,
		private stopRestApi: StopRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		private snackBar: MatSnackBar,
		private user: UserService,
		private calcConsumptionService: CalculateConsumptionService
	) {}
	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
		if (this.vehicleId) {
			this.stopRestApi.getDanglingStop(this.vehicleId).subscribe({
				next: (response) => {
					this.danglingStops = response;
					if (response.length > 0) {
						this.sumDanglingLitres = response.map((stop) => stop.litres).reduce((sum, current) => sum + current);
					} else {
						this.sumDanglingLitres = 0;
					}
					this.sumLitres = this.sumDanglingLitres;
				},
				error: (err: HttpErrorResponse) => {
					console.error('Error while getting dangling stops.', err);
					this.snackBar.open(`Napaka pri pridobivanju podatkov (${err.status})`, 'OK');
					this.location.back();
				},
			});

			this.consumptionRestApi.getLatestConsumptionByVehicleId(this.vehicleId).subscribe({
				next: (response) => {
					this.previousFuel = response;
					//previous data exists.
					this.consumptionStopForm.controls.start.setValue(response.endKilometres ?? null);
					if (response.endKilometres) {
						this.consumptionStopForm.controls.end.addValidators(Validators.min(response.endKilometres));
					}
				},
				error: (err) => {
					//no data exists
					this.forceFirstFuelling();
				},
			});
		} else {
			console.error('Vehicle id not defined in URL.');
			this.snackBar.open(`Napačen URL naslov.`, 'OK');
			this.location.back();
		}
	}

	drivingLocationChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingLocations = event.value;

		this.consumptionStopForm.controls.cityDriving.setValue(this.selectedDrivingLocations.includes('city'));
		this.consumptionStopForm.controls.ruralDriving.setValue(this.selectedDrivingLocations.includes('rural'));
		this.consumptionStopForm.controls.motorwayDriving.setValue(this.selectedDrivingLocations.includes('motorway'));
	}

	drivingModeChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingModes = event.value;

		this.consumptionStopForm.controls.normalDriving.setValue(this.selectedDrivingLocations.includes('normal'));
		this.consumptionStopForm.controls.ecoDriving.setValue(this.selectedDrivingLocations.includes('eco'));
		this.consumptionStopForm.controls.stuckInQueues.setValue(this.selectedDrivingLocations.includes('queue'));
		this.consumptionStopForm.controls.spiritedDriving.setValue(this.selectedDrivingLocations.includes('spirited'));
	}

	saveConsumption(): void {
		if (this.consumptionStopForm.valid) {
			this.createStopEntity();
			this.createConsumptionEntity();
			this.consumptionRestApi.saveNewConsumption(this.vehicleId!, this.consumption!).subscribe({
				next: (response) => {
					this.stop!.partOfConsumptionId = response.id;
					this.saveStop(response.id!);
				},
				error: (err: HttpErrorResponse) => {
					this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
					console.warn(err);
				},
			});
		} else {
			this.triggerErrors.emit();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}

	saveStop(consumptionId: number): void {
		if (this.stop) {
			this.stopRestApi.saveStop(this.vehicleId!, this.stop).subscribe({
				next: (response) => {
					if (this.danglingStops.length > 0) {
						this.updateStops(consumptionId);
					} else {
						this.location.back();
					}
				},
				error: (err) => {
					this.snackBar.open(`Napaka pri shranjevanju (${err.status}). Kontaktiraj podporo.`, 'OK');
					console.error('Error while saving stop.', err);
				},
			});
		}
	}

	updateStops(consumptionId: number): void {
		if (this.danglingStops.length > 0) {
			this.stopRestApi
				.updateMultipleStops(
					this.vehicleId!,
					consumptionId,
					this.danglingStops.map((stop) => stop.id!)
				)
				.subscribe({
					next: (response) => {
						this.location.back();
					},
					error: (err) => {
						this.snackBar.open(`Napaka pri posodabljanju (${err.status})`, 'OK');
						console.error('Error while updating stops.', err);
					},
				});
		}
	}

	calculateConsumption(): void {
		const litres = this.consumptionStopForm.controls.litres.value;
		this.sumLitres = roundTo((litres ?? 0) + this.sumDanglingLitres, 2);
		const trip = this.consumptionStopForm.controls.trip.value;
		if (litres && trip && !this.firstFullFueling) {
			this.consumptionFormControl.setValue(this.calcConsumptionService.calculate(trip, this.sumLitres));
		}
	}

	calculateKilometres(): void {
		if (!this.forceFirstFuel) {
			const start = this.consumptionStopForm.controls.start.value!;
			if (this.enterTripKilometres) {
				const trip = this.consumptionStopForm.controls.trip.value;
				if (trip) {
					this.consumptionStopForm.controls.end.setValue(start + trip);
				}
			} else {
				const end = this.consumptionStopForm.controls.end.value;
				if (start && end) {
					this.consumptionStopForm.controls.trip.setValue(end - start);
				}
			}
			this.calculateConsumption();
		}
	}

	switchKilometreMode(): void {
		this.enterTripKilometres = !this.enterTripKilometres;
		if (this.enterTripKilometres) {
			this.hideStartKilometres = true;
		}
	}

	private createStopEntity(): void {
		let petrolStation: PetrolStation | undefined;
		if (this.consumptionStopForm.controls.petrolStation.value) {
			petrolStation = { id: this.consumptionStopForm.controls.petrolStation.value?.id };
		}
		this.stop = {
			date: format(this.consumptionStopForm.controls.date.value, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			latitude: this.consumptionStopForm.controls.lat.value ?? undefined,
			longitude: this.consumptionStopForm.controls.lon.value ?? undefined,
			location: this.consumptionStopForm.controls.location.value ?? undefined,
			litres: this.consumptionStopForm.controls.litres.value!,
			partOfConsumptionId: 0,
			pricePerLitre: this.consumptionStopForm.controls.pricePerLitre.value ?? undefined,
			totalPrice: this.consumptionStopForm.controls.totalPrice.value ?? undefined,
			petrolStationDto: petrolStation,
			countryCode: this.consumptionStopForm.controls.countryCode.value?.country_code ?? undefined,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
	private createConsumptionEntity(): void {
		let sumLitres = this.stop!.litres;
		let sumTotalPrice = this.stop!.totalPrice ?? 0;

		const danglingStopsLitreMap = this.danglingStops.map((stop) => stop.litres);
		const danglingStopsCostMap = this.danglingStops.map((stop) => stop.totalPrice ?? 0);
		if (danglingStopsLitreMap.length > 0) {
			sumLitres += danglingStopsLitreMap.reduce((sum, current) => sum + current);
		}
		if (danglingStopsLitreMap.length > 0) {
			sumTotalPrice += danglingStopsCostMap.reduce((sum, current) => sum + current);
		}

		this.consumption = {
			cityDriving: this.consumptionStopForm.controls.cityDriving.value,
			consumption: this.consumptionFormControl.value ?? undefined,
			date: format(this.consumptionStopForm.controls.date.value, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.consumptionStopForm.controls.description.value ?? undefined,
			ecoDriving: this.consumptionStopForm.controls.ecoDriving.value,
			endKilometres: this.consumptionStopForm.controls.end.value ?? undefined,
			sumLitres: sumLitres,
			motorwayDriving: this.consumptionStopForm.controls.motorwayDriving.value,
			normalDriving: this.consumptionStopForm.controls.normalDriving.value,
			ruralDriving: this.consumptionStopForm.controls.ruralDriving.value,
			spiritedDriving: this.consumptionStopForm.controls.spiritedDriving.value,
			startKilometres: this.consumptionStopForm.controls.start.value ?? undefined,
			stuckInQueues: this.consumptionStopForm.controls.stuckInQueues.value,
			sumTotalPrice: sumTotalPrice,
			tripKilometres: this.consumptionStopForm.controls.trip.value ?? undefined,
			firstFuel: this.firstFullFueling,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}

	private forceFirstFuelling(): void {
		this.forceFirstFuel = true;
		this.hideStartKilometres = true;
		this.enterTripKilometres = false;
		this.firstFullFueling = true;
		this.consumptionStopForm.controls.normalDriving.setValue(false);
		this.selectedDrivingModes = [];
	}
}
