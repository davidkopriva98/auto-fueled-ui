import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { roundTo } from 'round-to';
import { StopForm } from '../entities/stop-form';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
	selector: 'app-manage-vehicle-stop',
	templateUrl: './manage-vehicle-stop.component.html',
	styleUrls: ['./manage-vehicle-stop.component.scss'],
})
export class ManageVehicleStopComponent implements OnInit {
	title?: string;
	disableGpsLocation = false;
	fuelForm = new FormGroup<StopForm>({
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		litres: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		totalPrice: new FormControl(null),
		pricePerLitre: new FormControl(null),
		location: new FormControl(null),
		lat: new FormControl(null),
		lon: new FormControl(null),
	});

	private vehicleId?: number;

	constructor(private route: ActivatedRoute, private location: Location, private snackBar: MatSnackBar) {}
	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
	}

	saveStop(): void {}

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
}
