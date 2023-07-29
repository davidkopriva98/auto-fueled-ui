import { Component, ElementRef, EventEmitter, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConsumptionAndStopForm } from '../../entities/consumption-and-stop-form';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Consumption } from '../../entities/consumption';
import { format, isSameHour } from 'date-fns';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { Location, NgIf } from '@angular/common';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { Stop } from '../../entities/stop';
import { roundTo } from 'round-to';
import { PetrolStation } from '../../entities/petrol-station';
import { Country } from '../../entities/country';
import { UserService } from '../../services/user.service';
import { CreateConsumption } from '../../entities/create-consumption';
import { CalculateConsumptionService } from '../../services/calculate-consumption.service';
import { fadeSlideInOut, slideVertical } from '../../animations';
import { Subscription } from 'rxjs';
import { TripRestApiService } from '../services/trip-rest-api.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TextFieldModule } from '@angular/cdk/text-field';
import { InputDrivingModeComponent } from '../components/input-driving-mode/input-driving-mode.component';
import { InputDrivingLocationComponent } from '../components/input-driving-location/input-driving-location.component';
import { InputLocationComponent } from '../components/input-location/input-location.component';
import { InputLitresComponent } from '../components/input-litres/input-litres.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { InputDateComponent } from '../../components/input-date/input-date.component';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
	selector: 'app-add-consumption',
	templateUrl: './add-consumption.component.html',
	styleUrls: ['./add-consumption.component.scss'],
	animations: [slideVertical, fadeSlideInOut],
	standalone: true,
	imports: [
		NavBarComponent,
		NgIf,
		MtxLoaderModule,
		ReactiveFormsModule,
		LabelManageComponent,
		InputDateComponent,
		MatFormFieldModule,
		MatInputModule,
		MatIconModule,
		MatButtonModule,
		InputLitresComponent,
		InputLocationComponent,
		InputDrivingLocationComponent,
		InputDrivingModeComponent,
		TextFieldModule,
		MatSlideToggleModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogModule,
	],
})
export class AddConsumptionComponent implements OnInit {
	@ViewChild('form') form?: ElementRef<HTMLFormElement>;

	enterTripKilometres = false;
	showAdvancedSettings = false;

	loadingTrips = true;
	loadingDangling = true;
	loadingLatest = true;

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
		motorwayDriving: new FormControl(null),
		cityDriving: new FormControl(null),
		ruralDriving: new FormControl(null),
		stuckInQueues: new FormControl(false, { nonNullable: true }),
		ecoDriving: new FormControl(false, { nonNullable: true }),
		spiritedDriving: new FormControl(false, { nonNullable: true }),
		normalDriving: new FormControl(false, { nonNullable: true }),
		description: new FormControl(null),
		petrolStation: new FormControl<PetrolStation | null>(null),
		countryCode: new FormControl<Country | null>(null),
		firstFuel: new FormControl(false, { nonNullable: true }),
	});

	consumptionFormControl = new FormControl<number | null>({ value: null, disabled: true });

	firstFuelling = false;

	previousFuel?: Consumption;
	triggerErrors = new EventEmitter<unknown>();
	petrolStationFromPrice = new EventEmitter<string>();
	disableOnlinePrice = false;
	vehicleId!: number;
	protected danglingStops: Stop[] = [];
	protected sumLitres?: number;
	private consumption?: CreateConsumption;
	private stop?: Stop;
	private sumDanglingLitres = 0;
	private dateChangeSubscription?: Subscription;

	constructor(
		private consumptionRestApi: ConsumptionRestApiService,
		private stopRestApi: StopRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		private snackBar: MatSnackBar,
		private user: UserService,
		private calcConsumptionService: CalculateConsumptionService,
		private tripRestApi: TripRestApiService
	) {}
	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
		if (this.vehicleId) {
			this.getDanglingStops();
			this.getLatestConsumption();
			this.getTrips();

			this.dateChangeSubscription = this.consumptionStopForm.controls.date.valueChanges.subscribe((value) => {
				this.disableOnlinePrice = !isSameHour(this.consumptionStopForm.controls.date.value!, new Date());
			});
		} else {
			console.error('Vehicle id not defined in URL.');
			this.snackBar.open(`Napačen URL naslov.`, 'OK');
			this.location.back();
		}
	}

	saveConsumption(): void {
		if (this.consumptionStopForm.valid) {
			this.createStopEntity();
			this.createConsumptionEntity();
			this.consumptionRestApi.saveNewConsumption(this.vehicleId!, this.consumption!).subscribe({
				next: (response) => {
					this.deleteUsedTrips();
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
		if (litres && trip && !this.consumptionStopForm.value.firstFuel) {
			this.consumptionFormControl.setValue(this.calcConsumptionService.calculate(trip, this.sumLitres));
		}
	}

	calculateKilometres(): void {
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

	switchKilometreMode(): void {
		this.enterTripKilometres = !this.enterTripKilometres;
	}

	firstFuelToggled(): void {
		const value = this.consumptionStopForm.value.firstFuel;
		if (this.firstFuelling) {
			if (value) {
				this.consumptionStopForm.controls.start.removeValidators(Validators.required);
			} else {
				this.consumptionStopForm.controls.start.addValidators(Validators.required);
			}
		}
	}

	private deleteUsedTrips(): void {
		this.tripRestApi.deleteAllVehicleTrips(this.vehicleId!).subscribe({
			error: (err: HttpErrorResponse) => {
				console.error('Error while deleting trips.', err);
				this.snackBar.open(`Napaka pri brisanju uporabljenih poti - ${err.status}`, 'OK');
			},
		});
	}

	private getTrips(): void {
		this.tripRestApi.getAllVehicleTrips(this.vehicleId!).subscribe({
			next: (response) => {
				let rural = 0;
				let city = 0;
				let motorway = 0;
				let desc = '';

				response.forEach((trip) => {
					rural += trip.ruralDriving ?? 0;
					city += trip.cityDriving ?? 0;
					motorway += trip.motorwayDriving ?? 0;
					desc += trip.description + ', ';
				});
				desc = desc.slice(0, -2);

				setTimeout(() => {
					this.consumptionStopForm.controls.cityDriving.setValue(city);
					this.consumptionStopForm.controls.ruralDriving.setValue(rural);
					this.consumptionStopForm.controls.motorwayDriving.setValue(motorway);
					this.consumptionStopForm.controls.description.setValue(desc);
					this.loadingTrips = false;
				});
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while getting dangling stops.', err);
				this.snackBar.open(`Napaka pri pridobivanju podatkov (${err.status})`, 'OK');
				this.location.back();
			},
		});
	}

	private getLatestConsumption(): void {
		this.consumptionRestApi.getLatestConsumptionByVehicleId(this.vehicleId!).subscribe({
			next: (response) => {
				this.consumptionStopForm.controls.start.removeValidators(Validators.required);
				this.previousFuel = response;
				//previous data exists.
				this.firstFuelling = false;
				this.consumptionStopForm.controls.start.setValue(response.endKilometres ?? null);
				if (response.endKilometres) {
					this.consumptionStopForm.controls.end.addValidators(Validators.min(response.endKilometres));
				}
				setTimeout(() => (this.loadingLatest = false));
			},
			error: (err) => {
				//no data exists
				//this.consumptionStopForm.controls.start.addValidators(Validators.required);
				this.firstFuelling = true;
				this.loadingLatest = false;
				this.consumptionStopForm.controls.firstFuel.setValue(true);
			},
		});
	}

	private getDanglingStops(): void {
		this.stopRestApi.getDanglingStop(this.vehicleId!).subscribe({
			next: (response) => {
				this.danglingStops = response;
				if (response.length > 0) {
					this.sumDanglingLitres = response.map((stop) => stop.litres).reduce((sum, current) => sum + current);
				} else {
					this.sumDanglingLitres = 0;
				}
				this.sumLitres = this.sumDanglingLitres;
				setTimeout(() => (this.loadingDangling = false));
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while getting dangling stops.', err);
				this.snackBar.open(`Napaka pri pridobivanju podatkov (${err.status})`, 'OK');
				this.location.back();
			},
		});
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
			location: this.consumptionStopForm.controls.location.value?.trim() ?? undefined,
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
			cityDriving: this.consumptionStopForm.value.cityDriving ?? undefined,
			consumption: this.consumptionFormControl.value ?? undefined,
			date: format(this.consumptionStopForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.consumptionStopForm.value.description?.trim() ?? undefined,
			ecoDriving: this.consumptionStopForm.value.ecoDriving,
			endKilometres: this.consumptionStopForm.value.end ?? undefined,
			sumLitres: sumLitres,
			motorwayDriving: this.consumptionStopForm.value.motorwayDriving ?? undefined,
			normalDriving: this.consumptionStopForm.value.normalDriving ?? undefined,
			ruralDriving: this.consumptionStopForm.value.ruralDriving ?? undefined,
			spiritedDriving: this.consumptionStopForm.value.spiritedDriving,
			startKilometres: this.consumptionStopForm.value.start ?? undefined,
			stuckInQueues: this.consumptionStopForm.value.stuckInQueues,
			sumTotalPrice: sumTotalPrice,
			tripKilometres: this.consumptionStopForm.value.trip ?? undefined,
			firstFuel: this.consumptionStopForm.value.firstFuel,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
