import { AsyncPipe, NgOptimizedImage } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	DestroyRef,
	effect,
	inject,
	input,
	signal,
	untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule, MatPrefix } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { getTime, parseISO } from 'date-fns';
import * as countries from 'i18n-iso-countries';
import countryDataEn from 'i18n-iso-countries/langs/en.json';
import countryDataSl from 'i18n-iso-countries/langs/sl.json';
import { map, Observable, startWith } from 'rxjs';

import { Country } from '../../../entities/country';
import { LocationCountryForm } from '../../../entities/location-country-form';
import { PetrolStation } from '../../../entities/petrol-station';
import { SelectLocationFromMapComponent } from '../../../map/dialogs/select-location-from-map/select-location-from-map.component';
import { LatLong } from '../../../map/entities/lat-lon';
import { MapRestApiService } from '../../../map/services/map-rest-api.service';
import { PetrolStationsStateService } from '../../../petrol-stations/services/petrol-stations-state.service';
import { DeviceSizeService } from '../../../services/device-size.service';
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
		MatPrefix,
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputLocationComponent {
	readonly locationForm = input.required<FormGroup<LocationCountryForm>>();
	readonly petrolStationFormControl = input.required<FormControl<PetrolStation | null>>();
	readonly petrolStationNameFromPrice = input<string>();
	readonly autoGetLocation = input(true);
	filteredPetrolStations?: Observable<PetrolStation[]>;
	countriesOfficial: Country[] = [];
	filteredCountriesOfficial?: Observable<Country[]>;
	readonly loadingCountry = signal(false);
	readonly petrolStation = signal<PetrolStation | undefined>(undefined);
	readonly petrolStationLogo = computed(() => {
		if (this.petrolStation()?.id) {
			return `petrol-station/${this.petrolStation()?.id}/image`;
		}
		return undefined;
	});
	readonly petrolStationVersion = computed(() => getTime(parseISO(this.petrolStation()?.modifiedAt ?? '')));
	readonly imageFailedToLoad = signal(false);
	protected readonly isGpsDisabled = signal(false);
	private snackbar = inject(MatSnackBar);
	private destroy = inject(DestroyRef);
	private mapApi = inject(MapRestApiService);
	private afDialog = inject(AfDialogService);
	private deviceSize = inject(DeviceSizeService);
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly gridColumnGap = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'large'));
	readonly gridRowGap = computed<Gap>(() => (this.deviceSize.isHandset() ? 'none' : 'small'));
	private mapDialogRef: MatDialogRef<SelectLocationFromMapComponent> | undefined;
	private petrolStationsState = inject(PetrolStationsStateService);

	constructor() {
		countries.registerLocale(countryDataSl);
		countries.registerLocale(countryDataEn);
		for (const [key, value] of Object.entries(countries.getNames('sl'))) {
			this.countriesOfficial.push({ countryCode: key, country: value });
		}

		effect(() => {
			if (this.petrolStationNameFromPrice()) {
				// TODO temp fix from wrong PS name from API -> MOL PAY&GO is really INA
				const fixPSNameFromPrice = this.petrolStationNameFromPrice()!.replace('MOL PAY&GO', 'INA');
				const correctStation = this.petrolStationsState
					.allPetrolStations()
					.find((petrolStation) => fixPSNameFromPrice.toUpperCase().includes(petrolStation.brand!.toUpperCase()));
				if (correctStation) {
					this.petrolStationFormControl().setValue(correctStation);
				}
			}
		});

		effect(() => {
			this.petrolStation.set(this.petrolStationFormControl().value ?? undefined);
			this.petrolStationFormControl()
				.valueChanges.pipe(takeUntilDestroyed(this.destroy))
				.subscribe((value) => {
					this.petrolStation.set(value ?? undefined);
					this.imageFailedToLoad.set(false);
				});

			this.filteredPetrolStations = this.petrolStationFormControl().valueChanges.pipe(
				takeUntilDestroyed(this.destroy),
				startWith(''),
				map((value) => {
					// eslint-disable-next-line @typescript-eslint/no-base-to-string -- FIXME
					const name = value?.toString();
					return name
						? this.petrolStationAutocompleteFilter(name)
						: this.petrolStationsState.allPetrolStations().slice();
				}),
			);
		});

		effect(() => {
			if (this.autoGetLocation()) {
				untracked(() => this.getLocation());
			}
		});

		effect(() => {
			this.filteredCountriesOfficial = this.locationForm().controls.countryCode.valueChanges.pipe(
				startWith(''),
				map((value) => {
					// eslint-disable-next-line @typescript-eslint/no-base-to-string -- FIXME
					const name = value?.toString();
					return name ? this.countryAutocompleteFilter(name) : this.countriesOfficial.slice();
				}),
			);
		});
	}

	protected get latitudeControl() {
		return this.locationForm().controls.lat;
	}

	protected get longitudeControl() {
		return this.locationForm().controls.lon;
	}

	protected get locationControl() {
		return this.locationForm().controls.location;
	}

	protected get countryCodeControl() {
		return this.locationForm().controls.countryCode;
	}

	getPetrolStationLogo(petrolStation?: PetrolStation | string): string {
		if (petrolStation && typeof petrolStation !== 'string' && petrolStation.id) {
			return `petrol-station/${petrolStation.id}/image`;
		}
		return '';
	}

	onImageError() {
		this.imageFailedToLoad.set(true);
	}

	openMapDialog(): void {
		this.mapDialogRef = this.afDialog.openDialog(SelectLocationFromMapComponent, undefined, DesiredDialogWidth.MAP);
		this.mapDialogRef
			.afterClosed()
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((result?: LatLong) => {
				this.mapDialogRef = undefined;
				if (result !== undefined) {
					this.latitudeControl.setValue(result.latitude!);
					this.longitudeControl.setValue(result.longitude!);
					this.getCountryFromLocation(result.latitude!, result.longitude!);
				}
			});
	}

	getCountryFromLocation(lat: number, lon: number): void {
		this.loadingCountry.set(true);
		this.countryCodeControl.setValue(null);
		this.locationControl.setValue(null);

		this.mapApi.getReverseGeocode(lat, lon, 10).subscribe({
			next: (response) => {
				this.countryCodeControl.setValue({
					countryCode: response.body!.address.countryCode,
					country: response.body!.address.country,
				});
				this.locationControl.setValue(response.body!.name);
				this.loadingCountry.set(false);
			},
			error: (err) => {
				console.error('Could not get country from GPS location.', err);
				this.loadingCountry.set(false);
				this.snackbar.open('Avtomatsko pridobivanje države in mesta ni uspelo.', 'OK');
			},
		});
	}

	getLocation(): void {
		if (navigator.geolocation) {
			this.isGpsDisabled.set(false);
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const longitude = position.coords.longitude;
					const latitude = position.coords.latitude;
					this.latitudeControl.setValue(latitude);
					this.longitudeControl.setValue(longitude);
					this.getCountryFromLocation(latitude, longitude);
				},
				(error) => {
					this.isGpsDisabled.set(true);
					console.warn('Error geolocation', error);
					this.snackbar.open('Pridobivanje GPS lokacije ni uspelo.', 'OK');
				},
			);
		} else {
			this.isGpsDisabled.set(true);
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
		if (this.latitudeControl.value && this.longitudeControl.value) {
			this.getCountryFromLocation(this.latitudeControl.value, this.longitudeControl.value);
		}
	}

	/*private getPetrolStations(): void {
		this.petrolStationApi.getAllPetrolStations(false).subscribe({
			next: (response) => {
				this.petrolStationsState.allPetrolStations.set(response);
			},
		});
	}*/

	private petrolStationAutocompleteFilter(value?: string): PetrolStation[] {
		if (value === undefined) {
			return this.petrolStationsState.allPetrolStations();
		}
		const filterValue = value.toLowerCase();
		return this.petrolStationsState
			.allPetrolStations()
			.filter((option) => option.brand!.toLowerCase().includes(filterValue));
	}

	private countryAutocompleteFilter(value?: string): Country[] {
		if (value === undefined) {
			return this.countriesOfficial;
		}
		const filterValue = value.toLocaleLowerCase();
		return this.countriesOfficial.filter((option) => option.country.toLocaleLowerCase().includes(filterValue));
	}
}
