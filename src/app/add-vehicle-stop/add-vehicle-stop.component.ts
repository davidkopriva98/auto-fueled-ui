import { Component, EventEmitter, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { StopForm } from '../entities/stop-form';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Stop } from '../entities/stop';
import { format, isSameHour } from 'date-fns';
import { PetrolStation } from '../entities/petrol-station';
import { Country } from '../entities/country';
import { UserService } from '../services/user.service';
import { NearestFuelPricesRestApiService } from '../services/nearest-fuel-prices-rest-api.service';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';
import { Vehicle } from '../entities/vehicle';
import { HttpErrorResponse } from '@angular/common/http';
import { NearestFuelPrices } from '../entities/nearest-fuel-prices';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { SelectFuelPriceBottomSheetComponent } from '../components/select-fuel-price-bottom-sheet/select-fuel-price-bottom-sheet.component';
import { FuelPrice } from '../entities/fuel-price';
import { MatDialog } from '@angular/material/dialog';
import { SelectFuelStationDialogComponent } from '../components/select-fuel-station-dialog/select-fuel-station-dialog.component';
import { StopRestApiService } from '../services/stop-rest-api.service';
import { Location } from '@angular/common';

@Component({
	selector: 'app-add-vehicle-stop',
	templateUrl: './add-vehicle-stop.component.html',
	styleUrls: ['./add-vehicle-stop.component.scss'],
})
export class AddVehicleStopComponent implements OnInit {
	title?: string;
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

	triggerErrors = new EventEmitter<unknown>();
	protected stop?: Stop;
	protected vehicleId?: number;
	protected vehicle?: Vehicle;

	constructor(
		public route: ActivatedRoute,
		public snackBar: MatSnackBar,
		private user: UserService,
		private fuelPricesApi: NearestFuelPricesRestApiService,
		private stopApi: StopRestApiService,
		private location: Location,
		private vehicleApi: VehicleRestApiService,
		private bottomSheet: MatBottomSheet,
		private dialog: MatDialog
	) {}
	ngOnInit(): void {
		this.title = 'Vnesi novo točenje';
		this.vehicleId = this.route.snapshot.params['vehicleId'];
		this.getVehicle();
	}

	fetchPricePerLitre(): void {
		if (
			this.stopForm.controls.lat.value &&
			this.stopForm.controls.lon.value &&
			isSameHour(this.stopForm.controls.date.value!, new Date()) &&
			this.vehicle &&
			this.vehicle.fuelType
		) {
			this.fuelPricesApi
				.getNearestFuelPrice(this.stopForm.controls.lat.value, this.stopForm.controls.lon.value)
				.subscribe({
					next: (response) => {
						this.selectFuelPrice(response);
					},
					error: (err: HttpErrorResponse) => {
						console.error('Error while getting fuel prices', err);
						this.snackBar.open(`Napaka med pridobivanjem cene ${err.status}`, 'OK');
					},
				});
		} else {
			this.snackBar.open('Avtomatsko pridobivanje cene ni možno.', 'OK');
		}
	}

	saveStop(): void {
		console.log(this.stopForm, this.stopForm.valid);
		if (this.stopForm.valid) {
			this.prepareStopEntity();
			if (this.stop) {
				this.stopApi.saveStop(this.vehicleId!, this.stop!).subscribe({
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
		} else {
			this.triggerErrors.emit();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}

	private selectFuelPrice(fuelPrices: NearestFuelPrices[]): void {
		if (fuelPrices.length === 1) {
			this.showCorrectFuelPrice(fuelPrices[0]);
		} else if (fuelPrices.length > 1) {
			const dialogRef = this.dialog.open(SelectFuelStationDialogComponent, {
				data: { nearestStations: fuelPrices },
			});

			dialogRef.afterClosed().subscribe((result) => {
				if (result != undefined) {
					this.showCorrectFuelPrice(result);
				}
			});
		}
	}

	private showCorrectFuelPrice(prices: NearestFuelPrices): void {
		const fuelPriceList: FuelPrice[] = [];
		if (this.vehicle!.fuelType === 'petrol') {
			fuelPriceList.push(...this.getPetrolFuelPrices(prices));
		} else if (this.vehicle!.fuelType === 'diesel') {
			fuelPriceList.push(...this.getDieselFuelPrices(prices));
		} else {
			fuelPriceList.push(...this.getPetrolFuelPrices(prices));
			fuelPriceList.push(...this.getDieselFuelPrices(prices));
			fuelPriceList.push(...this.getLpgFuelPrices(prices));
		}
		this.bottomSheet
			.open(SelectFuelPriceBottomSheetComponent, { data: { prices: fuelPriceList } })
			.afterDismissed()
			.subscribe((response) => {
				if (response != undefined) {
					this.stopForm.controls.pricePerLitre.setValue(response);
				}
			});
	}

	private getPetrolFuelPrices(prices: NearestFuelPrices): FuelPrice[] {
		const fuelPrices: FuelPrice[] = [];
		if (prices.petrol95) {
			fuelPrices.push({ price: prices.petrol95, name: 'Bencin 95' });
		}
		if (prices.petrol98) {
			fuelPrices.push({ price: prices.petrol98, name: 'Bencin 98' });
		}
		if (prices.petrol100) {
			fuelPrices.push({ price: prices.petrol100, name: 'Bencin 100' });
		}
		return fuelPrices;
	}
	private getDieselFuelPrices(prices: NearestFuelPrices): FuelPrice[] {
		const fuelPrices: FuelPrice[] = [];
		if (prices.dizel) {
			fuelPrices.push({ price: prices.dizel, name: 'Dizel' });
		}
		if (prices.dizelPremium) {
			fuelPrices.push({ price: prices.dizelPremium, name: 'Dizel Premium' });
		}
		return fuelPrices;
	}
	private getLpgFuelPrices(prices: NearestFuelPrices): FuelPrice[] {
		const fuelPrices: FuelPrice[] = [];
		if (prices.lpg) {
			fuelPrices.push({ price: prices.lpg, name: 'LPG' });
		}
		return fuelPrices;
	}

	private getVehicle(): void {
		this.vehicleApi.getVehicle(this.vehicleId!).subscribe({
			next: (vehicleResponse) => {
				this.vehicle = vehicleResponse;
			},
			error: (err) => {
				console.error(`Error while getting vehicle ${this.vehicleId}.`, err);
			},
		});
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
