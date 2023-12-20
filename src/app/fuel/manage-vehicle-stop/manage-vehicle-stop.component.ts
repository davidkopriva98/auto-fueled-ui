import { Component, DestroyRef, EventEmitter, inject, Input, OnInit, signal, WritableSignal } from '@angular/core';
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
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatDialogModule } from '@angular/material/dialog';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { Location, NgIf } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { StopRestApiService } from '../../services/stop-rest-api.service';

@Component({
	selector: 'app-manage-vehicle-stop',
	templateUrl: './manage-vehicle-stop.component.html',
	styleUrls: ['./manage-vehicle-stop.component.scss'],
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
	providers: [],
})
export class ManageVehicleStopComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;

	loadingData = signal(false);
	savingInProgress = signal(false);
	title: WritableSignal<string> = signal('Vnesi podatke o točenju');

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

	petrolStationFromPrice = new EventEmitter<string>();

	disableOnlinePrice = false;
	triggerErrors = new EventEmitter<unknown>();
	protected snackBar = inject(MatSnackBar);
	protected location = inject(Location);
	protected stopApi = inject(StopRestApiService);
	protected stop?: Stop;
	private destroy = inject(DestroyRef);
	private user = inject(UserService);

	constructor() {}

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;

		this.stopForm.controls.date.valueChanges.pipe(takeUntilDestroyed(this.destroy)).subscribe((value) => {
			this.checkIfOnlinePriceAllowed();
		});
		this.stopForm.controls.lat.valueChanges.pipe(takeUntilDestroyed(this.destroy)).subscribe((value) => {
			this.checkIfOnlinePriceAllowed();
		});
		this.stopForm.controls.lon.valueChanges.pipe(takeUntilDestroyed(this.destroy)).subscribe((value) => {
			this.checkIfOnlinePriceAllowed();
		});
	}

	saveStop(): void {}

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
			countryCode: this.stopForm.controls.countryCode.value?.country_code ?? undefined,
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
