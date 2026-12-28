import { Location } from '@angular/common';
import { Component, computed, effect, inject, input, numberAttribute, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { format, isSameHour } from 'date-fns';

import { InputDateComponent } from '../../components/input-date/input-date.component';
import { Country } from '../../entities/country';
import { PetrolStation } from '../../entities/petrol-station';
import { Stop } from '../../entities/stop';
import { StopForm } from '../../entities/stop-form';
import { BaseComponent } from '../../helpers/base-component';
import { AllConsumptionService } from '../../services/all-consumption.service';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { UserService } from '../../services/user.service';
import { AfCardComponent } from '../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../shared/components/af-grid/af-grid.component';
import { AfTitleComponent } from '../../shared/components/af-title/af-title.component';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { Gap } from '../../shared/types/gap.type';
import { InputLitresComponent } from '../components/input-litres/input-litres.component';
import { InputLocationComponent } from '../components/input-location/input-location.component';

import { AfLoadingOverlayComponent } from '../../shared/components/af-loading-overlay/af-loading-overlay.component';

@Component({
	selector: 'app-manage-vehicle-stop',
	templateUrl: './manage-vehicle-stop.component.html',
	styleUrls: ['./manage-vehicle-stop.component.scss'],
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
	providers: [],
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'dataLoading()' },
})
export class ManageVehicleStopComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	readonly loadingData = signal(false);
	readonly savingInProgress = signal(false);
	readonly dataLoading = computed(() => this.loadingData());
	readonly loading = computed(() => this.dataLoading() || this.savingInProgress());
	readonly subtitle = signal<string | undefined>(undefined);

	autoGetLocation = true;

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

	readonly petrolStationNameFromPrice = signal<string | undefined>(undefined);

	readonly disableOnlinePrice = signal(false);
	readonly currentLatitude = signal<number | undefined>(undefined);
	readonly currentLongitude = signal<number | undefined>(undefined);
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));
	protected snackBar = inject(MatSnackBar);
	protected location = inject(Location);
	protected stopApi = inject(StopRestApiService);
	protected stop?: Stop;
	private userService = inject(UserService);
	private afNavbar = inject(AfNavbarService);
	private allConsumptionService = inject(AllConsumptionService);

	constructor() {
		super('medium', 'large');

		effect(() => {
			untracked(() => this.afNavbar.disableSaveButton).set(this.savingInProgress() || this.loadingData());
		});

		this.afNavbar.saveButtonClicked.pipe(takeUntilDestroyed()).subscribe(() => this.saveStop());

		this.stopForm.controls.date.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.checkIfOnlinePriceAllowed();
		});
		this.stopForm.controls.lat.valueChanges.pipe(takeUntilDestroyed()).subscribe((val) => {
			this.currentLatitude.set(val ?? undefined);
			this.checkIfOnlinePriceAllowed();
		});
		this.stopForm.controls.lon.valueChanges.pipe(takeUntilDestroyed()).subscribe((val) => {
			this.currentLongitude.set(val ?? undefined);
			this.checkIfOnlinePriceAllowed();
		});
	}

	saveStop(): void {
		this.allConsumptionService.resetForVehicle(this.vehicleId());
	}

	protected prepareStopEntity(): void {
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
			countryCode: this.stopForm.controls.countryCode.value?.countryCode ?? undefined,
			createdBy: this.userService.userEmail,
			modifiedBy: this.userService.userEmail,
		};
	}

	protected checkIfOnlinePriceAllowed(): void {
		this.disableOnlinePrice.set(
			!isSameHour(this.stopForm.controls.date.value!, new Date()) &&
				this.stopForm.value.lat != null &&
				this.stopForm.value.lon != null,
		);
	}
}
