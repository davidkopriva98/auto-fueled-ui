import { Component, computed, effect, inject, input, numberAttribute, signal, untracked } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StopForm } from '../../entities/stop-form';
import { PetrolStation } from '../../entities/petrol-station';
import { Country } from '../../entities/country';
import { Stop } from '../../entities/stop';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserService } from '../../services/user.service';
import { format, isSameHour } from 'date-fns';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { InputLocationComponent } from '../components/input-location/input-location.component';
import { InputLitresComponent } from '../components/input-litres/input-litres.component';
import { InputDateComponent } from '../../components/input-date/input-date.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { Location } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { BaseComponent } from '../../helpers/base-component';
import { AfGridComponent } from '../../shared/components/af-grid/af-grid.component';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AfCardComponent } from '../../shared/components/af-card/af-card.component';
import { AfTitleComponent } from '../../shared/components/af-title/af-title.component';
import { Gap } from '../../shared/types/gap.type';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { AllConsumptionService } from '../../services/all-consumption.service';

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
	],
	providers: [],
	host: { class: 'selected-vehicle-page', '[class.selected-vehicle-page--flex]': 'loading()' },
})
export class ManageVehicleStopComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	readonly loadingData = signal(false);
	readonly savingInProgress = signal(false);
	readonly loading = computed(() => this.loadingData() || this.savingInProgress());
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

	disableOnlinePrice = false;
	readonly innerCardPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'medium'));
	protected snackBar = inject(MatSnackBar);
	protected location = inject(Location);
	protected stopApi = inject(StopRestApiService);
	protected stop?: Stop;
	private user = inject(UserService);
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
		this.stopForm.controls.lat.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
			this.checkIfOnlinePriceAllowed();
		});
		this.stopForm.controls.lon.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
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
			createdBy: this.user.email!,
			modifiedBy: this.user.email!,
		};
	}

	protected checkIfOnlinePriceAllowed(): void {
		this.disableOnlinePrice =
			!isSameHour(this.stopForm.controls.date.value!, new Date()) &&
			this.stopForm.value.lat != null &&
			this.stopForm.value.lon != null;
	}
}
