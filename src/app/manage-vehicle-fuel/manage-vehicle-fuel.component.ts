import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FuelForm } from '../entities/fuel-form';
import { MatButtonToggleChange } from '@angular/material/button-toggle';

@Component({
	selector: 'app-manage-vehicle-fuellll',
	templateUrl: './manage-vehicle-fuel.component.html',
	styleUrls: ['./manage-vehicle-fuel.component.scss'],
})
export class ManageVehicleFuelComponent {
	title?: string;
	enterTripKilometres = true;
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
	}
}
