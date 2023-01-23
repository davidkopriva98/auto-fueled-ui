import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FuelForm } from '../entities/fuel-form';
import { MatButtonToggleChange } from '@angular/material/button-toggle';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Fuel } from '../entities/fuel';
import { roundTo } from 'round-to';
import { format } from 'date-fns';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { Location } from '@angular/common';

@Component({
	selector: 'app-manage-vehicle-fuellll',
	templateUrl: './manage-vehicle-consumption.component.html',
	styleUrls: ['./manage-vehicle-consumption.component.scss'],
	animations: [
		trigger('slideVertical', [
			state('*', style({ height: 0, visibility: 'hidden', overflow: 'hidden' })),
			state('show', style({ height: '*' })),
			transition('* => *', [animate('300ms cubic-bezier(0.25, 0.8, 0.25, 1)')]),
		]),
	],
})
export class ManageVehicleConsumptionComponent implements OnInit {
	title?: string;
	enterTripKilometres = false;
	forceFirstFuel = false;
	hideStartKilometres = true;
	disableKilometresModeChange = false;
	disableGpsLocation = false;
	fullTank = true;
	fuelForm = new FormGroup<FuelForm>({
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
		consumption: new FormControl({ value: null, disabled: true }),
		motorwayDriving: new FormControl(false, { nonNullable: true }),
		cityDriving: new FormControl(false, { nonNullable: true }),
		ruralDriving: new FormControl(false, { nonNullable: true }),
		stuckInQueues: new FormControl(false, { nonNullable: true }),
		ecoDriving: new FormControl(false, { nonNullable: true }),
		spiritedDriving: new FormControl(false, { nonNullable: true }),
		normalDriving: new FormControl(true, { nonNullable: true }),
		description: new FormControl(null),
		firstFuel: new FormControl(false, { nonNullable: true }),
	});
	selectedDrivingLocations: string[] = [];
	selectedDrivingModes: string[] = ['normal'];
	previousFuel?: Fuel;
	private vehicleId?: number;
	private fuel?: Fuel;

	constructor(
		private fuelRestApi: ConsumptionRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		private snackBar: MatSnackBar
	) {}
	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
		if (this.vehicleId) {
			this.fuelRestApi.getLatestFuelByVehicleId(this.vehicleId).subscribe({
				next: (response) => {
					this.previousFuel = response;
					//previous data exists.
					this.fuelForm.controls.start.setValue(response.endKilometres ?? null);
				},
				error: (err) => {
					//no data exists
					this.forceFirstFuelling();
				},
			});
		} else {
			//TODO
		}
	}

	getLocation(): void {
		if (navigator.geolocation) {
			this.disableGpsLocation = false;
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const longitude = position.coords.longitude;
					const latitude = position.coords.latitude;
					console.log(`${latitude} and ${longitude}`);
					this.fuelForm.controls.lat.setValue(latitude);
					this.fuelForm.controls.lon.setValue(longitude);
				},
				(error) => {
					this.disableGpsLocation = true;
					console.warn('Error geolocation', error);
				}
			);
		} else {
			this.disableGpsLocation = true;
			console.warn('No support for geolocation');
		}
	}

	drivingLocationChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingLocations = event.value;

		this.fuelForm.controls.cityDriving.setValue(this.selectedDrivingLocations.includes('city'));
		this.fuelForm.controls.ruralDriving.setValue(this.selectedDrivingLocations.includes('rural'));
		this.fuelForm.controls.motorwayDriving.setValue(this.selectedDrivingLocations.includes('motorway'));
	}

	drivingModeChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingModes = event.value;

		this.fuelForm.controls.ecoDriving.setValue(this.selectedDrivingLocations.includes('eco'));
		this.fuelForm.controls.stuckInQueues.setValue(this.selectedDrivingLocations.includes('queue'));
		this.fuelForm.controls.spiritedDriving.setValue(this.selectedDrivingLocations.includes('spirited'));
	}

	saveFuel(): void {
		console.log(this.fuelForm.valid);
		if (this.fuelForm.valid) {
			this.createFuelEntity();
			console.log(this.fuel);
			this.fuelRestApi.saveNewFuel(this.vehicleId!, this.fuel!).subscribe({
				next: (response) => {
					console.log(response);
					this.location.back();
				},
				error: (err: HttpErrorResponse) => {
					this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
					console.warn(err);
				},
			});
		}
	}

	calculateConsumption(): void {
		const litre = this.fuelForm.controls.litres.value;
		const trip = this.fuelForm.controls.trip.value;
		console.log('calculate consumption', this.fullTank, !this.fuelForm.controls.firstFuel.value, litre, trip);
		if (this.fullTank && !this.fuelForm.controls.firstFuel.value && litre && trip) {
			this.fuelForm.controls.consumption.setValue(roundTo((litre / trip) * 100, 2));
		}
	}

	calculateKilometres(): void {
		if (!this.forceFirstFuel) {
			const start = this.fuelForm.controls.start.value!;
			if (this.enterTripKilometres) {
				const trip = this.fuelForm.controls.trip.value;
				if (trip) {
					this.fuelForm.controls.end.setValue(start + trip);
				}
			} else {
				const end = this.fuelForm.controls.end.value;
				if (start && end) {
					this.fuelForm.controls.trip.setValue(end - start);
				}
			}
		}
	}

	switchKilometreMode(): void {
		this.enterTripKilometres = !this.enterTripKilometres;
	}

	calculatePrices(): void {
		const litresValue = this.fuelForm.controls.litres.value;
		const pplValue = this.fuelForm.controls.pricePerLitre.value;
		const priceValue = this.fuelForm.controls.totalPrice.value;

		if (litresValue && pplValue) {
			this.fuelForm.controls.totalPrice.setValue(roundTo(litresValue * pplValue, 2));
		} else if (pplValue && priceValue) {
			this.fuelForm.controls.litres.setValue(roundTo(priceValue / pplValue, 2));
		} else if (litresValue && priceValue) {
			this.fuelForm.controls.pricePerLitre.setValue(roundTo(priceValue / litresValue, 3));
		}
	}

	private createFuelEntity(): void {
		this.fuel = {
			cityDriving: this.fuelForm.controls.cityDriving.value,
			consumption: this.fuelForm.controls.consumption.value ?? undefined,
			date: format(this.fuelForm.controls.date.value, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.fuelForm.controls.description.value ?? undefined,
			ecoDriving: this.fuelForm.controls.ecoDriving.value,
			endKilometres: this.fuelForm.controls.end.value ?? undefined,
			firstFuel: this.fuelForm.controls.firstFuel.value,
			litres: this.fuelForm.controls.litres.value!,
			location: this.fuelForm.controls.location.value ?? undefined,
			motorwayDriving: this.fuelForm.controls.motorwayDriving.value,
			normalDriving: this.fuelForm.controls.normalDriving.value,
			pricePerLitre: this.fuelForm.controls.pricePerLitre.value ?? undefined,
			ruralDriving: this.fuelForm.controls.ruralDriving.value,
			spiritedDriving: this.fuelForm.controls.spiritedDriving.value,
			startKilometres: this.fuelForm.controls.start.value ?? undefined,
			stuckInQueues: this.fuelForm.controls.stuckInQueues.value,
			totalPrice: this.fuelForm.controls.totalPrice.value ?? undefined,
			tripKilometres: this.fuelForm.controls.trip.value ?? undefined,
			latitude: this.fuelForm.controls.lat.value ?? undefined,
			longitude: this.fuelForm.controls.lon.value ?? undefined,
		};
	}

	private forceFirstFuelling(): void {
		this.forceFirstFuel = true;
		this.hideStartKilometres = true;
		this.enterTripKilometres = false;
		this.disableKilometresModeChange = true;
		this.fuelForm.controls.firstFuel.setValue(true);
		this.fuelForm.controls.normalDriving.setValue(false);
		this.selectedDrivingModes = [];
		this.fuelForm.controls.firstFuel.disable();
	}
}
