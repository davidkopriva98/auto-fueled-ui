import {
	Component,
	computed,
	effect,
	ElementRef,
	inject,
	input,
	numberAttribute,
	signal,
	untracked,
	viewChild,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConsumptionAndStopForm } from '../../../entities/consumption-and-stop-form';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { Consumption } from '../../../entities/consumption';
import { format, isSameHour } from 'date-fns';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { Location, NgIf } from '@angular/common';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { Stop } from '../../../entities/stop';
import { roundTo } from 'round-to';
import { PetrolStation } from '../../../entities/petrol-station';
import { Country } from '../../../entities/country';
import { UserService } from '../../../services/user.service';
import { CreateConsumption } from '../../../entities/create-consumption';
import { CalculateConsumptionService } from '../../../services/calculate-consumption.service';
import { fadeSlideInOut, slideVertical } from '../../../animations/animations';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TextFieldModule } from '@angular/cdk/text-field';
import { InputDrivingModeComponent } from '../../components/input-driving-mode/input-driving-mode.component';
import { InputLocationComponent } from '../../components/input-location/input-location.component';
import { InputLitresComponent } from '../../components/input-litres/input-litres.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

import { MatFormFieldModule } from '@angular/material/form-field';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { ConsumptionAndStopEntity } from '../../entities/consumption-and-stop-entity';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BaseComponent } from '../../../helpers/base-component';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { TripDescriptionsHelper } from '../../../trips/helpers/trip-descriptions.helper';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { Gap } from '../../../shared/types/gap.type';
import { AfNavbarService } from '../../../shared/services/af-navbar.service';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AllConsumptionService } from '../../../services/all-consumption.service';

@Component({
	selector: 'app-add-consumption',
	templateUrl: './add-consumption-view.component.html',
	styleUrls: ['./add-consumption-view.component.scss'],
	animations: [slideVertical, fadeSlideInOut],
	imports: [
		NgIf,
		MtxLoaderModule,
		ReactiveFormsModule,
		InputDateComponent,
		MatFormFieldModule,
		MatInputModule,
		MatIconModule,
		MatButtonModule,
		InputLitresComponent,
		InputLocationComponent,
		InputDrivingModeComponent,
		TextFieldModule,
		MatSlideToggleModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatDialogModule,
		AfGridComponent,
		MatProgressSpinner,
		AfCardComponent,
		AfTitleComponent,
		AfLabelValueComponent,
	],
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'loading()' },
})
export class AddConsumptionViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	readonly form = viewChild<ElementRef<HTMLFormElement>>('form');

	enterTripKilometres = false;
	readonly showAdvancedSettings = signal(false);
	readonly showDrivingDetails = signal(false);

	readonly loadingTrips = signal(true);
	readonly loadingDangling = signal(true);
	readonly loadingLatest = signal(true);
	readonly savingInProgress = signal(false);
	readonly loading = computed(
		() => this.loadingLatest() || this.loadingDangling() || this.loadingLatest() || this.savingInProgress(),
	);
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
		roofBox: new FormControl(false, { nonNullable: true }),
		description: new FormControl(null),
		petrolStation: new FormControl<PetrolStation | null>(null),
		countryCode: new FormControl<Country | null>(null),
		firstFuel: new FormControl(false, { nonNullable: true }),
	});
	consumptionFormControl = new FormControl<number | null>({ value: null, disabled: true });
	firstFuelling = false;
	previousFuel?: Consumption;
	readonly petrolStationFromPrice = signal<string | undefined>(undefined);
	disableOnlinePrice = false;
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));
	protected danglingStops: Stop[] = [];
	protected sumLitres?: number;
	protected sumDanglingLitres = 0;
	private consumption?: CreateConsumption;
	private stop?: Stop;
	private consumptionRestApi = inject(ConsumptionRestApiService);
	private stopRestApi = inject(StopRestApiService);
	private location = inject(Location);
	private snackBar = inject(MatSnackBar);
	private user = inject(UserService);
	private calcConsumptionService = inject(CalculateConsumptionService);
	private vehicleApi = inject(VehicleRestApiService);
	private allConsumptionService = inject(AllConsumptionService);
	private afNavbar = inject(AfNavbarService);
	private readonly currentLatitude = signal<number | undefined>(undefined);
	private readonly currentLongitude = signal<number | undefined>(undefined);
	private usedLatitude?: number;
	private usedLongitude?: number;
	readonly disableFindPetrolStationButton = computed(() => {
		if (this.petrolStationFromPrice() !== undefined) {
			return this.currentLatitude() === this.usedLatitude && this.currentLongitude() === this.usedLongitude;
		}
		return false;
	});

	constructor() {
		super('medium', 'large');

		effect(() => {
			this.getDanglingStops(this.vehicleId());
			this.getLatestConsumption(this.vehicleId());
			this.getTrips(this.vehicleId());
		});

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(this.savingInProgress());
		});

		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.saveConsumption());

		this.consumptionStopForm.controls.date.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.disableOnlinePrice = !isSameHour(this.consumptionStopForm.controls.date.value!, new Date());
		});

		effect(() => {
			if (this.petrolStationFromPrice() !== undefined) {
				this.usedLongitude = this.consumptionStopForm.controls.lon.value ?? undefined;
				this.usedLatitude = this.consumptionStopForm.controls.lat.value ?? undefined;
			}
		});

		this.consumptionStopForm.controls.lat.valueChanges
			.pipe(takeUntilDestroyed())
			.subscribe((val) => this.currentLatitude.set(val ?? undefined));
		this.consumptionStopForm.controls.lon.valueChanges
			.pipe(takeUntilDestroyed())
			.subscribe((val) => this.currentLongitude.set(val ?? undefined));
	}

	saveConsumption(): void {
		if (this.consumptionStopForm.valid) {
			this.savingInProgress.set(true);
			this.createStopEntity();
			this.createConsumptionEntity();

			const newConsumptionEntity: ConsumptionAndStopEntity = {
				consumptionDto: this.consumption!,
				stopDto: this.stop!,
				danglingStopIds: this.danglingStops.map((stop) => stop.id!),
			};

			this.consumptionRestApi.saveNewConsumption(this.vehicleId(), newConsumptionEntity).subscribe({
				next: (response) => {
					this.allConsumptionService.consumptions.delete(this.vehicleId());
					this.location.back();
				},
				error: (err: HttpErrorResponse) => {
					this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
					console.warn(err);
				},
			});
		} else {
			this.consumptionStopForm.markAllAsTouched();
			this.snackBar.open('Manjkajo nekateri podatki.', 'OK');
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

	private getTrips(vehicleId: number): void {
		this.vehicleApi.getVehicleTrips(vehicleId).subscribe({
			next: (response) => {
				let rural = 0;
				let city = 0;
				let motorway = 0;
				let desc = '';

				(response.body ?? []).forEach((trip) => {
					rural += trip.ruralDriving ?? 0;
					city += trip.cityDriving ?? 0;
					motorway += trip.motorwayDriving ?? 0;
				});
				if (response.body && response.body.length > 0) {
					const trips = TripDescriptionsHelper.prepareTripsForDescription(response.body);
					desc = TripDescriptionsHelper.getTripsDescription(trips[0], trips[1]);
				}

				setTimeout(() => {
					this.consumptionStopForm.controls.cityDriving.setValue(city > 0 ? city : null);
					this.consumptionStopForm.controls.ruralDriving.setValue(rural > 0 ? rural : null);
					this.consumptionStopForm.controls.motorwayDriving.setValue(motorway > 0 ? motorway : null);
					this.consumptionStopForm.controls.description.setValue(desc);
					this.loadingTrips.set(false);
				});
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while getting dangling stops.', err);
				this.snackBar.open(`Napaka pri pridobivanju podatkov (${err.status})`, 'OK');
				this.location.back();
			},
		});
	}

	private getLatestConsumption(vehicleId: number): void {
		this.consumptionRestApi.getLatestConsumptionByVehicleId(vehicleId).subscribe({
			next: (response) => {
				this.consumptionStopForm.controls.start.removeValidators(Validators.required);
				this.previousFuel = response;
				//previous data exists.
				this.firstFuelling = false;
				this.consumptionStopForm.controls.start.setValue(response.endKilometres ?? null);
				if (response.endKilometres) {
					this.consumptionStopForm.controls.end.addValidators(Validators.min(response.endKilometres));
				}
				setTimeout(() => this.loadingLatest.set(false));
			},
			error: (err) => {
				//no data exists
				//this.consumptionStopForm.controls.start.addValidators(Validators.required);
				this.firstFuelling = true;
				this.loadingLatest.set(false);
				this.consumptionStopForm.controls.firstFuel.setValue(true);
			},
		});
	}

	private getDanglingStops(vehicleId: number): void {
		this.stopRestApi.getDanglingStop(vehicleId).subscribe({
			next: (response) => {
				this.danglingStops = response;
				if (response.length > 0) {
					this.sumDanglingLitres = response.map((stop) => stop.litres).reduce((sum, current) => sum + current);
				} else {
					this.sumDanglingLitres = 0;
				}
				this.sumLitres = this.sumDanglingLitres;
				setTimeout(() => this.loadingDangling.set(false));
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
			countryCode: this.consumptionStopForm.controls.countryCode.value?.countryCode ?? undefined,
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

		let trip = this.consumptionStopForm.value.trip ?? 0;
		let city = this.consumptionStopForm.value.cityDriving ?? undefined;
		let rural = this.consumptionStopForm.value.ruralDriving ?? undefined;
		let motorway = this.consumptionStopForm.value.motorwayDriving ?? undefined;
		const drivingLocationSum = (city ?? 0) + (rural ?? 0) + (motorway ?? 0);
		if (drivingLocationSum > trip) {
			const divideBy = (city !== undefined ? 1 : 0) + (rural !== undefined ? 1 : 0) + (motorway !== undefined ? 1 : 0);
			const diff = Math.round((drivingLocationSum - trip) / divideBy);
			city = city !== undefined ? city - diff : undefined;
			rural = rural !== undefined ? rural - diff : undefined;
			motorway = motorway !== undefined ? motorway - diff : undefined;
		}
		this.consumption = {
			consumption: this.consumptionFormControl.value ?? undefined,
			date: format(this.consumptionStopForm.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: this.consumptionStopForm.value.description?.trim() ?? undefined,
			ecoDriving: this.consumptionStopForm.value.ecoDriving,
			endKilometres: this.consumptionStopForm.value.end ?? undefined,
			sumLitres: sumLitres,
			cityDriving: city,
			ruralDriving: rural,
			motorwayDriving: motorway,
			normalDriving: this.consumptionStopForm.value.normalDriving ?? undefined,
			spiritedDriving: this.consumptionStopForm.value.spiritedDriving,
			startKilometres: this.consumptionStopForm.value.start ?? undefined,
			stuckInQueues: this.consumptionStopForm.value.stuckInQueues,
			roofBox: this.consumptionStopForm.value.roofBox,
			sumTotalPrice: sumTotalPrice,
			tripKilometres: this.consumptionStopForm.value.trip ?? undefined,
			firstFuel: this.consumptionStopForm.value.firstFuel,
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}
}
