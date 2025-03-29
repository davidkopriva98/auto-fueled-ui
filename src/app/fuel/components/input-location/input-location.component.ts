import {
	Component,
	DestroyRef,
	effect,
	EventEmitter,
	inject,
	input,
	Input,
	OnInit,
	Output,
	untracked,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PetrolStationRestApiService } from '../../../services/petrol-station-rest-api.service';
import { PetrolStation } from '../../../entities/petrol-station';
import { map, Observable, startWith } from 'rxjs';
import * as countries from 'i18n-iso-countries';
import countryDataEn from 'i18n-iso-countries/langs/en.json';
import countryDataSl from 'i18n-iso-countries/langs/sl.json';
import { Country } from '../../../entities/country';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatOptionModule } from '@angular/material/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MapRestApiService } from '../../../map/services/map-rest-api.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SelectLocationFromMapComponent } from '../../../map/dialogs/select-location-from-map/select-location-from-map.component';
import { DeviceSizeService } from '../../../services/device-size.service';

@Component({
	selector: 'app-input-location',
	templateUrl: './input-location.component.html',
	styleUrls: ['./input-location.component.scss'],
	imports: [
		MatFormFieldModule,
		MatInputModule,
		ReactiveFormsModule,
		MatIconModule,
		MatButtonModule,
		NgIf,
		MatAutocompleteModule,
		NgFor,
		MatOptionModule,
		MatProgressSpinnerModule,
		AsyncPipe,
	],
})
export class InputLocationComponent implements OnInit {
	@Input() latitudeFormControl?: FormControl<number | null>;
	@Input() longitudeFormControl?: FormControl<number | null>;
	@Input() locationFormControl?: FormControl<string | null>;
	@Input() petrolStationFormControl?: FormControl<PetrolStation | null>;
	@Input() countryCodeFormControl?: FormControl<Country | null>;
	//@Input() selectedPetrolStation?: EventEmitter<string>;
	readonly petrolStationNameFromPrice = input<string>();
	@Input() autoGetLocation: boolean = true;
	@Output() gpsDisabled = new EventEmitter<boolean>();
	petrolStations: PetrolStation[] = [];
	filteredPetrolStations?: Observable<PetrolStation[]>;
	countriesOfficial: Country[] = [];
	filteredCountriesOfficial?: Observable<Country[]>;
	loadingCountry = false;
	@Input({ required: true }) vehicleId!: number;
	protected isGpsDisabled = false;

	private petrolStationApi = inject(PetrolStationRestApiService);
	private snackbar = inject(MatSnackBar);
	private destroy = inject(DestroyRef);
	private mapApi = inject(MapRestApiService);
	private dialog = inject(MatDialog);
	private deviceSize = inject(DeviceSizeService);
	private mapDialogRef: MatDialogRef<SelectLocationFromMapComponent> | undefined;
	private mapDialogHeight = '80vh';
	private mapDialogWidth = '80vw';

	constructor() {
		countries.registerLocale(countryDataSl);
		countries.registerLocale(countryDataEn);
		for (const [key, value] of Object.entries(countries.getNames('sl'))) {
			this.countriesOfficial.push({ countryCode: key, country: value });
		}

		effect(() => {
			this.updateDialogSizeValues(this.deviceSize.isHandset() ?? false);
			untracked(() => {
				if (this.mapDialogRef) {
					this.mapDialogRef?.updateSize(this.mapDialogWidth, this.mapDialogHeight);
				}
			});
		});

		effect(() => {
			if (this.petrolStationNameFromPrice()) {
				const correctStation = this.petrolStations.find((petrolStation) =>
					this.petrolStationNameFromPrice()!.toUpperCase().includes(petrolStation.brand?.toUpperCase()!),
				);
				if (correctStation) {
					this.petrolStationFormControl?.setValue(correctStation);
				}
			}
		});
	}

	openMapDialog(): void {
		this.mapDialogRef = this.dialog.open(SelectLocationFromMapComponent, {
			width: this.mapDialogWidth,
			height: this.mapDialogHeight,
		});
		this.mapDialogRef
			.afterClosed()
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((result) => {
				this.mapDialogRef = undefined;
				if (result !== undefined) {
					this.latitudeFormControl!.setValue(+result[1]);
					this.longitudeFormControl!.setValue(+result[0]);
					this.getCountryFromLocation(+result[1], +result[0]);
				}
			});
	}

	ngOnInit(): void {
		this.petrolStationApi.getAllPetrolStations(false).subscribe({
			next: (response) => {
				this.petrolStations = response;

				this.filteredPetrolStations = this.petrolStationFormControl?.valueChanges.pipe(
					startWith(''),
					map((value) => {
						const name = value?.toString();
						return name ? this.petrolStationAutocompleteFilter(name as string) : this.petrolStations.slice();
					}),
				);
			},
		});
		this.filteredCountriesOfficial = this.countryCodeFormControl?.valueChanges.pipe(
			startWith(''),
			map((value) => {
				const name = value?.toString();
				return name ? this.countryAutocompleteFilter(name as string) : this.countriesOfficial.slice();
			}),
		);

		if (this.autoGetLocation) {
			this.getLocation();
		}
	}

	getCountryFromLocation(lat: number, lon: number): void {
		this.loadingCountry = true;
		this.countryCodeFormControl?.setValue(null);
		this.locationFormControl?.setValue(null);

		this.mapApi.getReverseGeocode(lat, lon, 10).subscribe({
			next: (response) => {
				this.countryCodeFormControl?.setValue({
					countryCode: response.body!.address.countryCode,
					country: response.body!.address.country,
				});
				this.locationFormControl?.setValue(response.body!.name);
				this.loadingCountry = false;
			},
			error: (err) => {
				console.error('Could not get country from GPS location.', err);
				this.loadingCountry = false;
				this.snackbar.open('Avtomatsko pridobivanje države in mesta ni uspelo.', 'OK');
			},
		});
	}

	getLocation(): void {
		if (navigator.geolocation) {
			this.gpsDisabled.emit(false);
			this.isGpsDisabled = false;
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const longitude = position.coords.longitude;
					const latitude = position.coords.latitude;
					this.latitudeFormControl!.setValue(latitude);
					this.longitudeFormControl!.setValue(longitude);
					this.getCountryFromLocation(latitude, longitude);
				},
				(error) => {
					this.gpsDisabled.emit(true);
					this.isGpsDisabled = true;
					console.warn('Error geolocation', error);
					this.snackbar.open('Pridobivanje GPS lokacije ni uspelo.', 'OK');
				},
			);
		} else {
			this.gpsDisabled.emit(true);
			this.isGpsDisabled = true;
			console.warn('No support for geolocation');
			this.snackbar.open('Ni podpore za GPS.', 'OK');
		}
	}

	displayPetrolStationBrand(user: PetrolStation): string {
		return user && user.brand ? user.brand : '';
	}

	displayCountry(country: Country): string {
		return country && country.country ? country.country : '';
	}

	coordinatesChange(): void {
		if (this.latitudeFormControl!.value && this.longitudeFormControl!.value) {
			this.getCountryFromLocation(this.latitudeFormControl!.value, this.longitudeFormControl!.value);
		}
	}

	private updateDialogSizeValues(isHandset: boolean) {
		if (isHandset) {
			this.mapDialogHeight = '100vh';
			this.mapDialogWidth = '100vw';
		} else {
			this.mapDialogHeight = '80vh';
			this.mapDialogWidth = '80vw';
		}
	}

	private petrolStationAutocompleteFilter(value?: string): PetrolStation[] {
		if (value === undefined) {
			return this.petrolStations;
		}
		const filterValue = value.toLowerCase();
		return this.petrolStations.filter((option) => option.brand!.toLowerCase().includes(filterValue));
	}

	private countryAutocompleteFilter(value?: string): Country[] {
		if (value === undefined) {
			return this.countriesOfficial;
		}
		const filterValue = value.toLocaleLowerCase();
		return this.countriesOfficial.filter((option) => option.country!.toLocaleLowerCase().includes(filterValue));
	}
}
