import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { StopForm } from '../entities/stop-form';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Stop } from '../entities/stop';
import { format } from 'date-fns';

@Component({
	selector: 'app-manage-vehicle-stop',
	templateUrl: './manage-vehicle-stop.component.html',
	styleUrls: ['./manage-vehicle-stop.component.scss'],
})
export class ManageVehicleStopComponent implements OnInit {
	title?: string;
	disableGpsLocation = false;
	stopForm = new FormGroup<StopForm>({
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		litres: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		totalPrice: new FormControl(null),
		pricePerLitre: new FormControl(null),
		location: new FormControl(null),
		lat: new FormControl(null),
		lon: new FormControl(null),
	});
	protected stop?: Stop;
	protected vehicleId?: number;

	constructor(public route: ActivatedRoute, public snackBar: MatSnackBar) {}
	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
	}

	saveStop(): void {
		console.log(this.stopForm, this.stopForm.valid);
		if (this.stopForm.valid) {
			this.prepareStopEntity();
		} else {
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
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
					this.stopForm.controls.lat.setValue(latitude);
					this.stopForm.controls.lon.setValue(longitude);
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

	private prepareStopEntity(): void {
		console.log('preparing stop');
		this.stop = {
			date: format(this.stopForm.controls.date.value, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			latitude: this.stopForm.controls.lat.value ?? undefined,
			litres: this.stopForm.controls.litres.value!,
			location: this.stopForm.controls.location.value ?? undefined,
			longitude: this.stopForm.controls.lon.value ?? undefined,
			pricePerLitre: this.stopForm.controls.pricePerLitre.value ?? undefined,
			totalPrice: this.stopForm.controls.totalPrice.value ?? undefined,
		};
	}
}
