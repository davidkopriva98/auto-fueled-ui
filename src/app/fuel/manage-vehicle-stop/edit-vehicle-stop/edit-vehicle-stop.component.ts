import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, numberAttribute } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import * as countries from 'i18n-iso-countries';
import countryDataEn from 'i18n-iso-countries/langs/en.json';
import countryDataSl from 'i18n-iso-countries/langs/sl.json';

import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { Consumption } from '../../../entities/consumption';
import { Country } from '../../../entities/country';
import { CreateConsumption } from '../../../entities/create-consumption';
import { Stop } from '../../../entities/stop';
import { CalculateConsumptionService } from '../../../services/calculate-consumption.service';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { InputLitresComponent } from '../../components/input-litres/input-litres.component';
import { InputLocationComponent } from '../../components/input-location/input-location.component';
import { ConsumptionAndStopEntity } from '../../entities/consumption-and-stop-entity';
import { ManageVehicleStopComponent } from '../manage-vehicle-stop.component';

import { AfLoadingOverlayComponent } from '../../../shared/components/af-loading-overlay/af-loading-overlay.component';

@Component({
	selector: 'app-edit-vehicle-stop',
	templateUrl: '../manage-vehicle-stop.component.html',
	styleUrls: ['../manage-vehicle-stop.component.scss'],
	imports: [
		ReactiveFormsModule,
		InputDateComponent,
		InputLitresComponent,
		InputLocationComponent,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogModule,
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
		AfLoadingOverlayComponent,
	],
})
export class EditVehicleStopComponent extends ManageVehicleStopComponent {
	readonly stopId = input.required({ transform: (v) => numberAttribute(v) });
	readonly consumptionId = input.required({ transform: (v) => numberAttribute(v) });
	protected consumptionApi = inject(ConsumptionRestApiService);
	protected calculateConsumption = inject(CalculateConsumptionService);
	private originalStop?: Stop;
	private originalConsumption?: Consumption;

	constructor() {
		super();
		this.loadingData.set(true);

		countries.registerLocale(countryDataSl);
		countries.registerLocale(countryDataEn);

		this.autoGetLocation = false;
		this.subtitle.set('Uredi obstoječe točenje');

		effect(() => {
			this.getStopAndConsumption();
		});
	}

	override saveStop(): void {
		super.saveStop();
		if (this.stopForm.valid) {
			this.prepareStopEntity();
			const consumption: CreateConsumption = this.updateConsumptionEntity();
			if (this.stop) {
				this.savingInProgress.set(true);
				this.stop.id = this.stopId();
				this.stop.createdBy = this.originalStop!.createdBy;
				this.stop.partOfConsumptionId = this.originalStop!.partOfConsumptionId;
				const updateEntity: ConsumptionAndStopEntity = {
					stopDto: this.stop,
					consumptionDto: consumption,
				};
				this.stopApi
					.updateStopAndConsumption(this.vehicleId(), this.stopId(), this.consumptionId(), updateEntity)
					.subscribe({
						next: () => {
							this.snackBar.open('Točenje uspešno posodobljeno.', 'OK');
							this.location.back();
						},
						error: (err: HttpErrorResponse) => {
							this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
							console.warn(err);
							this.savingInProgress.set(false);
						},
					});
			}
		} else {
			this.stopForm.markAllAsTouched();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}

	private updateConsumptionEntity(): CreateConsumption {
		let sumLitres = this.stop!.litres;
		let sumTotalPrice = this.stop!.totalPrice ?? 0;

		this.originalConsumption!.stopDtos.filter((stop) => stop.id !== this.stopId()).forEach((stop) => {
			sumLitres += stop.litres;
			sumTotalPrice += stop.totalPrice ?? 0;
		});

		const newConsumption = this.calculateConsumption.calculate(this.originalConsumption!.tripKilometres!, sumLitres);

		return {
			cityDriving: this.originalConsumption!.cityDriving,
			consumption: newConsumption,
			createdBy: this.originalConsumption!.createdBy,
			date: this.stop!.date,
			description: this.originalConsumption!.description,
			ecoDriving: this.originalConsumption!.ecoDriving,
			endKilometres: this.originalConsumption!.endKilometres,
			firstFuel: this.originalConsumption!.firstFuel,
			id: this.originalConsumption!.id,
			modifiedBy: this.stop!.modifiedBy,
			motorwayDriving: this.originalConsumption!.motorwayDriving,
			normalDriving: this.originalConsumption!.normalDriving,
			ruralDriving: this.originalConsumption!.ruralDriving,
			spiritedDriving: this.originalConsumption!.spiritedDriving,
			startKilometres: this.originalConsumption!.startKilometres,
			stuckInQueues: this.originalConsumption!.stuckInQueues,
			roofBox: this.originalConsumption!.roofBox,
			sumLitres: sumLitres,
			sumTotalPrice: sumTotalPrice,
			tripKilometres: this.originalConsumption!.tripKilometres,
		};
	}

	private getStopAndConsumption(): void {
		this.stopApi.getStop(this.vehicleId(), this.stopId()).subscribe({
			next: (value) => {
				this.originalStop = value;
				let country: Country | null = null;
				if (value.countryCode) {
					const name = countries.getName(value.countryCode, 'sl')!;
					country = { countryCode: value.countryCode, country: name };
				}
				this.stopForm.setValue({
					date: new Date(value.date),
					lat: value.latitude ?? null,
					location: value.location ?? null,
					countryCode: country,
					lon: value.longitude ?? null,
					petrolStation: value.petrolStationDto ?? null,
					litres: value.litres,
					pricePerLitre: value.pricePerLitre ?? null,
					totalPrice: value.totalPrice ?? null,
				});
				this.checkIfOnlinePriceAllowed();
				setTimeout(() => {
					this.loadingData.set(false);
				}, 300);
			},
			error: (err) => {
				this.location.back();
				this.snackBar.open('Napaka pri nalaganju tankanja.', 'OK');
				console.error('Error while loading stop', err);
			},
		});
		this.consumptionApi.getConsumptionById(this.vehicleId(), this.consumptionId()).subscribe({
			next: (value) => {
				this.originalConsumption = value;
			},
			error: (err) => {
				this.location.back();
				this.snackBar.open('Napaka pri nalaganju porabe.', 'OK');
				console.error('Error while loading consumption', err);
			},
		});
	}
}
