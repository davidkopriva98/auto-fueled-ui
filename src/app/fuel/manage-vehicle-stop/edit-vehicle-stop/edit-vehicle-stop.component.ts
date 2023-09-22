import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserService } from '../../../services/user.service';
import { HttpErrorResponse } from '@angular/common/http';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { Location, NgIf } from '@angular/common';
import { ManageVehicleStopComponent } from '../manage-vehicle-stop.component';
import { Country } from '../../../entities/country';
import * as countries from 'i18n-iso-countries';
import { Stop } from '../../../entities/stop';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { Consumption } from '../../../entities/consumption';
import { CreateConsumption } from '../../../entities/create-consumption';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { InputLocationComponent } from '../../components/input-location/input-location.component';
import { InputLitresComponent } from '../../components/input-litres/input-litres.component';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NavBarComponent } from '../../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ConsumptionAndStopEntity } from '../../entities/consumption-and-stop-entity';
import { CalculateConsumptionService } from '../../../services/calculate-consumption.service';

@Component({
	selector: 'app-edit-vehicle-stop',
	templateUrl: '../manage-vehicle-stop.component.html',
	styleUrls: ['../manage-vehicle-stop.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		ReactiveFormsModule,
		LabelManageComponent,
		InputDateComponent,
		InputLitresComponent,
		InputLocationComponent,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogModule,
		MtxLoaderModule,
		NgIf,
	],
})
export class EditVehicleStopComponent extends ManageVehicleStopComponent implements OnInit {
	@Input({ required: true }) stopId!: number;
	@Input({ required: true }) consumptionId!: number;
	private originalStop?: Stop;
	private originalConsumption?: Consumption;

	constructor(
		route: ActivatedRoute,
		snackBar: MatSnackBar,
		user: UserService,
		private stopApi: StopRestApiService,
		private consumptionApi: ConsumptionRestApiService,
		private location: Location,
		private calculateConsumption: CalculateConsumptionService
	) {
		super(route, snackBar, user);
		this.autoGetLocation = false;
		this.title.set('Uredi obstoječe točenje');
	}

	override ngOnInit() {
		this.loadingData.set(true);
		super.ngOnInit();
		this.consumptionId = +this.consumptionId;
		this.stopId = +this.stopId;
		this.getStopAndConsumption();
	}

	override saveStop(): void {
		if (this.stopForm.valid) {
			this.prepareStopEntity();
			const consumption: CreateConsumption = this.updateConsumptionEntity();
			if (this.stop) {
				this.savingInProgress.set(true);
				this.stop.id = this.stopId!;
				this.stop.createdBy = this.originalStop!.createdBy;
				this.stop.partOfConsumptionId = this.originalStop!.partOfConsumptionId;
				const updateEntity: ConsumptionAndStopEntity = {
					stopDto: this.stop!,
					consumptionDto: consumption,
				};
				this.stopApi.updateStopAndConsumption(this.vehicleId, this.stopId, this.consumptionId, updateEntity).subscribe({
					next: (response) => {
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
			this.triggerErrors.emit();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
		}
	}

	private updateConsumptionEntity(): CreateConsumption {
		let sumLitres = this.stop!.litres;
		let sumTotalPrice = this.stop!.totalPrice ?? 0;

		this.originalConsumption!.stopDtos.filter((stop) => stop.id !== this.stopId).forEach((stop) => {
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
			sumLitres: sumLitres,
			sumTotalPrice: sumTotalPrice,
			tripKilometres: this.originalConsumption!.tripKilometres,
		};
	}

	private getStopAndConsumption(): void {
		this.stopApi.getStop(this.vehicleId!, this.stopId!).subscribe({
			next: (value) => {
				this.originalStop = value;
				let country: Country | null = null;
				if (value.countryCode) {
					const name = countries.getName(value.countryCode, 'sl');
					country = { country_code: value.countryCode, country: name };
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
		this.consumptionApi.getConsumptionById(this.vehicleId!, this.consumptionId!).subscribe({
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
