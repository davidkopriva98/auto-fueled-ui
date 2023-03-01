import { Component, EventEmitter, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { StopForm } from '../entities/stop-form';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Stop } from '../entities/stop';
import { format, isSameHour } from 'date-fns';
import { PetrolStation } from '../entities/petrol-station';
import { Country } from '../entities/country';
import { UserService } from '../services/user.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatDialog } from '@angular/material/dialog';
import { StopRestApiService } from '../services/stop-rest-api.service';
import { Location } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
	selector: 'app-add-vehicle-stop',
	templateUrl: './add-vehicle-stop.component.html',
	styleUrls: ['./add-vehicle-stop.component.scss'],
})
export class AddVehicleStopComponent implements OnInit, OnDestroy {
	stopForm = new FormGroup<StopForm>({
		date: new FormControl<Date>(new Date(), { nonNullable: true, validators: [Validators.required] }),
		litres: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		totalPrice: new FormControl(null),
		pricePerLitre: new FormControl(null),
		location: new FormControl(null),
		lat: new FormControl(null),
		lon: new FormControl(null),
		petrolStation: new FormControl<PetrolStation | null>(null),
		countryCode: new FormControl<Country | null>(null),
	});

	disableOnlinePrice = false;
	triggerErrors = new EventEmitter<unknown>();
	protected stop?: Stop;
	protected vehicleId?: number;

	private dateChangeSubscription?: Subscription;

	constructor(
		public route: ActivatedRoute,
		public snackBar: MatSnackBar,
		private user: UserService,
		private stopApi: StopRestApiService,
		private location: Location,
		private bottomSheet: MatBottomSheet,
		private dialog: MatDialog
	) {}

	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];

		this.dateChangeSubscription = this.stopForm.controls.date.valueChanges.subscribe((value) => {
			this.disableOnlinePrice = !isSameHour(this.stopForm.controls.date.value!, new Date());
		});
	}

	ngOnDestroy(): void {
		if (this.dateChangeSubscription) {
			this.dateChangeSubscription.unsubscribe();
			this.dateChangeSubscription = undefined;
		}
	}

	saveStop(): void {
		if (this.stopForm.valid) {
			this.prepareStopEntity();
			if (this.stop) {
				this.stopApi.saveStop(this.vehicleId!, this.stop!).subscribe({
					next: (response) => {
						this.location.back();
					},
					error: (err: HttpErrorResponse) => {
						this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
						console.warn(err);
					},
				});
			}
		} else {
			this.triggerErrors.emit();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}

	private prepareStopEntity(): void {
		let petrolStation: PetrolStation | undefined;
		if (this.stopForm.controls.petrolStation.value) {
			petrolStation = { id: this.stopForm.controls.petrolStation.value?.id };
		}
		this.stop = {
			date: format(this.stopForm.controls.date.value!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			latitude: this.stopForm.controls.lat.value ?? undefined,
			litres: this.stopForm.controls.litres.value!,
			location: this.stopForm.controls.location.value?.trim() ?? undefined,
			longitude: this.stopForm.controls.lon.value ?? undefined,
			pricePerLitre: this.stopForm.controls.pricePerLitre.value ?? undefined,
			totalPrice: this.stopForm.controls.totalPrice.value ?? undefined,
			petrolStationDto: petrolStation,
			countryCode: this.stopForm.controls.countryCode.value?.country_code ?? undefined,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
