import { AsyncPipe, NgOptimizedImage } from '@angular/common';
import {
	Component,
	computed,
	DestroyRef,
	effect,
	EventEmitter,
	inject,
	Input,
	input,
	OnInit,
	Output,
	signal,
	untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import * as countries from 'i18n-iso-countries';
import countryDataEn from 'i18n-iso-countries/langs/en.json';
import countryDataSl from 'i18n-iso-countries/langs/sl.json';
import { map, Observable, startWith } from 'rxjs';

import { Country } from '../../../entities/country';
import { PetrolStation } from '../../../entities/petrol-station';
import { SelectLocationFromMapComponent } from '../../../map/dialogs/select-location-from-map/select-location-from-map.component';
import { LatLong } from '../../../map/entities/lat-lon';
import { MapRestApiService } from '../../../map/services/map-rest-api.service';
import { PetrolStationLogosHolderService } from '../../../petrol-stations/services/petrol-station-logos-holder.service';
import { DeviceSizeService } from '../../../services/device-size.service';
import { PetrolStationRestApiService } from '../../../services/petrol-station-rest-api.service';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { Gap } from '../../../shared/types/gap.type';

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
		MatAutocompleteModule,
		MatOptionModule,
		MatProgressSpinnerModule,
		AsyncPipe,
		AfGridComponent,
		NgOptimizedImage,
	],
})
export class InputLocationComponent implements OnInit {
	@Input() latitudeFormControl?: FormControl<number | null>;
	@Input() longitudeFormControl?: FormControl<number | null>;
	@Input() locationFormControl?: FormControl<string | null>;
	readonly petrolStationFormControl = input.required<FormControl<PetrolStation | null>>();
	@Input() countryCodeFormControl?: FormControl<Country | null>;
	//@Input() selectedPetrolStation?: EventEmitter<string>;
	readonly petrolStationNameFromPrice = input<string>();
	@Input() autoGetLocation = true;
	@Output() gpsDisabled = new EventEmitter<boolean>();
	petrolStations: PetrolStation[] = [];
	filteredPetrolStations?: Observable<PetrolStation[]>;
	countriesOfficial: Country[] = [];
	filteredCountriesOfficial?: Observable<Country[]>;
	loadingCountry = false;
	@Input({ required: true }) vehicleId!: number;
	readonly imgWidth = signal('0');
	readonly imgHeight = signal('0');
	protected isGpsDisabled = false;
	private petrolStationApi = inject(PetrolStationRestApiService);
	private snackbar = inject(MatSnackBar);
	private destroy = inject(DestroyRef);
	private mapApi = inject(MapRestApiService);
	private afDialog = inject(AfDialogService);
	private deviceSize = inject(DeviceSizeService);
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly gridColumnGap = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'large'));
	readonly gridRowGap = computed<Gap>(() => (this.deviceSize.isHandset() ? 'none' : 'small'));
	private mapDialogRef: MatDialogRef<SelectLocationFromMapComponent> | undefined;
	private petrolStationLogosHolder = inject(PetrolStationLogosHolderService);

	constructor() {
		countries.registerLocale(countryDataSl);
		countries.registerLocale(countryDataEn);
		for (const [key, value] of Object.entries(countries.getNames('sl'))) {
			this.countriesOfficial.push({ countryCode: key, country: value });
		}

		effect(() => {
			if (this.petrolStationNameFromPrice()) {
				const correctStation = this.petrolStations.find((petrolStation) =>
					this.petrolStationNameFromPrice()!.toUpperCase().includes(petrolStation.brand!.toUpperCase()),
				);
				if (correctStation) {
					this.petrolStationFormControl().setValue(correctStation);
				}
			}
		});

		effect(() => {
			this.petrolStationFormControl()
				.valueChanges.pipe(takeUntilDestroyed(this.destroy))
				.subscribe((value) => {
					if (value && value.image) {
						this.imgHeight.set(value.image.tags!.height);
						this.imgWidth.set(value.image.tags!.width);
					}
				});

			this.filteredPetrolStations = this.petrolStationFormControl().valueChanges.pipe(
				takeUntilDestroyed(this.destroy),
				startWith(''),
				map((value) => {
					// eslint-disable-next-line @typescript-eslint/no-base-to-string -- FIXME
					const name = value?.toString();
					return name ? this.petrolStationAutocompleteFilter(name) : this.petrolStations.slice();
				}),
			);
		});

		effect(() => {
			if (this.petrolStationLogosHolder.allPetrolStations().length === 0) {
				untracked(() => this.getPetrolStations());
			} else {
				this.petrolStations = this.petrolStationLogosHolder.allPetrolStations();
			}
		});
	}

	openMapDialog(): void {
		this.mapDialogRef = this.afDialog.openDialog(SelectLocationFromMapComponent, undefined, DesiredDialogWidth.MAP);
		this.mapDialogRef
			.afterClosed()
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((result?: LatLong) => {
				this.mapDialogRef = undefined;
				if (result !== undefined) {
					this.latitudeFormControl!.setValue(result.latitude!);
					this.longitudeFormControl!.setValue(result.longitude!);
					this.getCountryFromLocation(result.latitude!, result.longitude!);
				}
			});
	}

	ngOnInit(): void {
		this.filteredCountriesOfficial = this.countryCodeFormControl?.valueChanges.pipe(
			startWith(''),
			map((value) => {
				// eslint-disable-next-line @typescript-eslint/no-base-to-string -- FIXME
				const name = value?.toString();
				return name ? this.countryAutocompleteFilter(name) : this.countriesOfficial.slice();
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

	private getPetrolStations(): void {
		this.petrolStationApi.getAllPetrolStations(false).subscribe({
			next: (response) => {
				this.petrolStationLogosHolder.allPetrolStations.set(response);
			},
		});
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
		return this.countriesOfficial.filter((option) => option.country.toLocaleLowerCase().includes(filterValue));
	}
}
