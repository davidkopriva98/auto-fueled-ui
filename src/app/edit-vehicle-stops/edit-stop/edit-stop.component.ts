import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Stop } from '../../entities/stop';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { StopForm } from '../../entities/stop-form';
import { PetrolStation } from '../../entities/petrol-station';
import { Country } from '../../entities/country';
import * as countries from 'i18n-iso-countries';
import countryDataEn from 'i18n-iso-countries/langs/en.json';
import countryDataSl from 'i18n-iso-countries/langs/sl.json';
import { BehaviorSubject, Subscription } from 'rxjs';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { format } from 'date-fns';
import { UserService } from '../../services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-edit-stop',
	templateUrl: './edit-stop.component.html',
	styleUrls: ['./edit-stop.component.scss'],
})
export class EditStopComponent implements OnInit, OnDestroy {
	@Input() stop?: Stop;
	@Input() requestLitres?: EventEmitter<unknown>;
	@Output() lock = new BehaviorSubject<boolean>(true);
	@Output() litreAndCost = new EventEmitter<number[]>();
	triggerErrors = new EventEmitter<unknown>();
	stopForm = new FormGroup<StopForm>({
		date: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		litres: new FormControl(null, { nonNullable: true, validators: [Validators.required] }),
		totalPrice: new FormControl(null),
		pricePerLitre: new FormControl(null),
		location: new FormControl(null),
		lat: new FormControl(null),
		lon: new FormControl(null),
		petrolStation: new FormControl<PetrolStation | null>(null),
		countryCode: new FormControl<Country | null>(null),
	});
	notifyFormIsSet = new EventEmitter<unknown>();
	private subscription?: Subscription;

	constructor(private stopApi: StopRestApiService, private user: UserService, private snackbar: MatSnackBar) {}

	ngOnInit(): void {
		countries.registerLocale(countryDataSl);
		countries.registerLocale(countryDataEn);
		this.populateForm();

		this.stopForm.disable();

		this.subscription = this.requestLitres?.subscribe(() =>
			this.litreAndCost.emit([this.stop!.litres, this.stop!.totalPrice ?? 0])
		);
	}

	ngOnDestroy(): void {
		if (this.subscription) {
			this.subscription.unsubscribe();
			this.subscription = undefined;
		}
	}

	enableEdit(): void {
		this.lock.next(false);
		this.stopForm.enable();
	}

	cancel(): void {
		this.populateForm();
		this.lock.next(true);
		this.stopForm.disable();
	}

	save(): void {
		if (this.stopForm.valid) {
			const newStop = this.createStopEntity();
			this.stopApi.updateStop(this.stop!.vehicleId!, this.stop!.id!, newStop).subscribe({
				next: (response) => {
					this.stop = response;
					this.lock.next(true);
					this.stopForm.disable();
					this.populateForm();
				},
				error: (err: HttpErrorResponse) => {
					console.error('Error while saving stop.', err);
					this.snackbar.open(`Napaka (${err.status}) med shranjevanjem tankanja.`, 'OK');
				},
			});
		} else {
			this.triggerErrors.emit();
			this.snackbar.open('Nekatera polja vsebujejo napako.', 'OK');
		}
	}

	fetchPricePerLitre(): void {
		//do nothing
	}

	private createStopEntity(): Stop {
		let petrolStation: PetrolStation | undefined;
		if (this.stopForm.controls.petrolStation.value) {
			petrolStation = { id: this.stopForm.controls.petrolStation.value?.id };
		}
		return {
			date: format(this.stopForm.controls.date.value!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			latitude: this.stopForm.controls.lat.value ?? undefined,
			litres: this.stopForm.controls.litres.value!,
			location: this.stopForm.controls.location.value ?? undefined,
			longitude: this.stopForm.controls.lon.value ?? undefined,
			pricePerLitre: this.stopForm.controls.pricePerLitre.value ?? undefined,
			totalPrice: this.stopForm.controls.totalPrice.value ?? undefined,
			petrolStationDto: petrolStation,
			countryCode: this.stopForm.controls.countryCode.value?.country_code ?? undefined,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
			partOfConsumptionId: this.stop?.partOfConsumptionId,
		};
	}

	private populateForm(): void {
		let country: Country | null = null;
		if (this.stop!.countryCode) {
			const name = countries.getName(this.stop!.countryCode, 'sl');
			country = { country_code: this.stop!.countryCode, country: name };
		}

		this.stopForm.setValue({
			date: new Date(this.stop!.date),
			litres: this.stop!.litres,
			totalPrice: this.stop!.totalPrice ?? null,
			pricePerLitre: this.stop!.pricePerLitre ?? null,
			location: this.stop!.location ?? null,
			lat: this.stop!.latitude ?? null,
			lon: this.stop!.longitude ?? null,
			petrolStation: this.stop!.petrolStationDto ?? null,
			countryCode: country,
		});

		setTimeout(() => this.notifyFormIsSet.emit(), 250);
	}
}
