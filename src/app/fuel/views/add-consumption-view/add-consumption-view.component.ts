import { TextFieldModule } from '@angular/cdk/text-field';
import { Location } from '@angular/common';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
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
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { format, isSameHour } from 'date-fns';
import { roundTo } from 'round-to';

import { fadeSlideInOut, slideVertical } from '../../../animations/animations';
import { InputDateComponent } from '../../../components/input-date/input-date.component';
import { Consumption } from '../../../entities/consumption';
import { ConsumptionAndStopForm } from '../../../entities/consumption-and-stop-form';
import { Country } from '../../../entities/country';
import { CreateConsumption } from '../../../entities/create-consumption';
import { PetrolStation } from '../../../entities/petrol-station';
import { Stop } from '../../../entities/stop';
import { BaseComponent } from '../../../helpers/base-component';
import { Route } from '../../../routes/entities/route';
import { updateRouteSummary } from '../../../routes/helpers/route-name-utils';
import { AllConsumptionService } from '../../../services/all-consumption.service';
import { CalculateConsumptionService } from '../../../services/calculate-consumption.service';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { UserService } from '../../../services/user.service';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfLoadingOverlayComponent } from '../../../shared/components/af-loading-overlay/af-loading-overlay.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { AfNavbarService } from '../../../shared/services/af-navbar.service';
import { Gap } from '../../../shared/types/gap.type';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { InputDrivingModeComponent } from '../../components/input-driving-mode/input-driving-mode.component';
import { InputLitresComponent } from '../../components/input-litres/input-litres.component';
import { InputLocationComponent } from '../../components/input-location/input-location.component';
import { ConsumptionAndStopEntity } from '../../entities/consumption-and-stop-entity';
import { ReceiptOcrResponse } from '../../entities/receipt-ocr-response';
import { applyReceiptDraftToControls, readReceiptDraftFromNavigation } from '../../helpers/receipt-draft';

@Component({
	selector: 'app-add-consumption',
	templateUrl: './add-consumption-view.component.html',
	styleUrls: ['./add-consumption-view.component.scss'],
	animations: [slideVertical, fadeSlideInOut],
	imports: [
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
		AfLoadingOverlayComponent,
	],
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'dataLoading()' },
})
export class AddConsumptionViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	readonly form = viewChild<ElementRef<HTMLFormElement>>('form');
	readonly kilometresInput = viewChild<ElementRef<HTMLInputElement>>('kilometresInput');

	enterTripKilometres = false;
	readonly showAdvancedSettings = signal(false);
	readonly showDrivingDetails = signal(false);
	readonly autoGetLocation = signal(true);
	private readonly hasReceiptDraft = signal(false);
	private focusedAfterReceipt = false;

	readonly loadingDangling = signal(true);
	readonly loadingLatest = signal(true);
	readonly savingInProgress = signal(false);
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
	readonly disableOnlinePrice = signal(false);
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));
	protected danglingStops: Stop[] = [];
	protected sumLitres?: number;
	protected sumDanglingLitres = 0;
	private consumption?: CreateConsumption;
	private stop?: Stop;
	private consumptionRestApi = inject(ConsumptionRestApiService);
	private stopRestApi = inject(StopRestApiService);
	private location = inject(Location);
	private router = inject(Router);
	private snackBar = inject(MatSnackBar);
	private userService = inject(UserService);
	private calcConsumptionService = inject(CalculateConsumptionService);
	private vehicleApi = inject(VehicleRestApiService);
	private allConsumptionService = inject(AllConsumptionService);
	private afNavbar = inject(AfNavbarService);
	protected readonly currentLatitude = signal<number | undefined>(undefined);
	protected readonly currentLongitude = signal<number | undefined>(undefined);
	private usedLatitude?: number;
	private usedLongitude?: number;
	readonly disableFindPetrolStationButton = computed(() => {
		if (this.petrolStationFromPrice() !== undefined) {
			return this.currentLatitude() === this.usedLatitude && this.currentLongitude() === this.usedLongitude;
		}
		return false;
	});
	private readonly linkedRoutesResource = httpResource<Route[]>(
		() => this.vehicleApi.vehicleLinkedRoutesUrl(this.vehicleId()),
		{
			defaultValue: [],
		},
	);
	readonly dataLoading = computed(
		() => this.linkedRoutesResource.isLoading() || this.loadingLatest() || this.loadingDangling(),
	);
	readonly loading = computed(() => this.dataLoading() || this.savingInProgress());

	constructor() {
		super('medium', 'large');

		const receiptDraft = readReceiptDraftFromNavigation(this.router);
		if (receiptDraft) {
			this.hasReceiptDraft.set(true);
			this.applyReceiptDraft(receiptDraft);
		}

		effect(() => {
			if (this.hasReceiptDraft() && !this.dataLoading() && !this.focusedAfterReceipt) {
				const inputEl = this.kilometresInput()?.nativeElement;
				if (inputEl) {
					this.focusedAfterReceipt = true;
					setTimeout(() => inputEl.focus());
				}
			}
		});

		effect(() => {
			this.getDanglingStops(this.vehicleId());
			this.getLatestConsumption(this.vehicleId());
		});

		effect(() => {
			if (this.linkedRoutesResource.hasValue()) {
				let rural = 0;
				let city = 0;
				let motorway = 0;

				const linkedRoutes = this.linkedRoutesResource.value();
				const activeRoutes: Map<string, number> = new Map<string, number>();
				let description = '';

				linkedRoutes.forEach((route) => {
					rural += route.ruralDriving;
					city += route.cityDriving;
					motorway += route.motorwayDriving;
					description = updateRouteSummary(
						activeRoutes,
						`${route.startLocation}::${route.endLocation}::${route.description}`,
					);
				});

				this.consumptionStopForm.controls.cityDriving.setValue(city > 0 ? city : null);
				this.consumptionStopForm.controls.ruralDriving.setValue(rural > 0 ? rural : null);
				this.consumptionStopForm.controls.motorwayDriving.setValue(motorway > 0 ? motorway : null);
				this.consumptionStopForm.controls.description.setValue(description);
			}
		});

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(this.savingInProgress());
		});

		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.saveConsumption());

		this.consumptionStopForm.controls.date.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.disableOnlinePrice.set(!isSameHour(this.consumptionStopForm.controls.date.value, new Date()));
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
				next: () => {
					this.snackBar.open('Točenje uspešno shranjeno.', 'OK');
					this.allConsumptionService.consumptions.delete(this.vehicleId());
					this.location.back();
				},
				error: (err: HttpErrorResponse) => {
					this.snackBar.open(`Napaka pri shranjevanju (${err.status})`, 'OK');
					console.warn(err);
					this.savingInProgress.set(false);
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
			if (start != null && end != null) {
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
			error: () => {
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
				this.calculateConsumption();
				setTimeout(() => this.loadingDangling.set(false));
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while getting dangling stops.', err);
				this.snackBar.open(`Napaka pri pridobivanju podatkov (${err.status})`, 'OK');
				this.location.back();
			},
		});
	}

	private applyReceiptDraft(draft: ReceiptOcrResponse): void {
		const { parsedDate, hasLocation } = applyReceiptDraftToControls(this.consumptionStopForm.controls, draft);
		if (parsedDate) {
			this.disableOnlinePrice.set(!isSameHour(parsedDate, new Date()));
		}
		if (draft.latitude != null) {
			this.currentLatitude.set(draft.latitude);
		}
		if (draft.longitude != null) {
			this.currentLongitude.set(draft.longitude);
		}
		if (hasLocation) {
			this.autoGetLocation.set(false);
		}

		this.calculateConsumption();

		if (draft.warnings?.length) {
			this.snackBar.open(draft.warnings.join(' '), 'OK', { duration: 8000 });
		}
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
			createdBy: this.userService.userEmail,
			modifiedBy: this.userService.userEmail,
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

		const trip = this.consumptionStopForm.value.trip ?? 0;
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
			createdBy: this.userService.userEmail,
			modifiedBy: this.userService.userEmail,
		};
	}
}
