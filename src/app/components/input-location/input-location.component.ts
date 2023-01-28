import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';
import { PetrolStation } from '../../entities/petrol-station';
import { map, Observable, startWith } from 'rxjs';

@Component({
	selector: 'app-input-location',
	templateUrl: './input-location.component.html',
	styleUrls: ['./input-location.component.scss'],
})
export class InputLocationComponent implements OnInit {
	@Input() latitudeFormControl?: FormControl<number | null>;
	@Input() longitudeFormControl?: FormControl<number | null>;
	@Input() locationFormControl?: FormControl<string | null>;
	@Input() petrolStationFormControl?: FormControl<PetrolStation | null>;
	@Output() gpsDisabled = new EventEmitter<boolean>();
	petrolStations: PetrolStation[] = [];
	filteredPetrolStations?: Observable<PetrolStation[]>;
	protected isGpsDisabled = false;

	constructor(private petrolStationApi: PetrolStationRestApiService) {}

	ngOnInit(): void {
		//todo tmp
		this.petrolStationFormControl = new FormControl<PetrolStation | null>(null);

		this.petrolStationApi.getAllPetrolStations().subscribe({
			next: (response) => {
				this.petrolStations = response;

				this.filteredPetrolStations = this.petrolStationFormControl?.valueChanges.pipe(
					startWith(''),
					map((value) => {
						const name = value?.toString();
						return name ? this.petrolStationAutocompleteFilter(name as string) : this.petrolStations.slice();
					})
				);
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
				},
				(error) => {
					this.gpsDisabled.emit(true);
					this.isGpsDisabled = true;
					console.warn('Error geolocation', error);
				}
			);
		} else {
			this.gpsDisabled.emit(true);
			this.isGpsDisabled = true;
			console.warn('No support for geolocation');
		}
	}

	displayPetrolStationBrand(user: PetrolStation): string {
		return user && user.brand ? user.brand : '';
	}

	private petrolStationAutocompleteFilter(value?: string): PetrolStation[] {
		if (value === undefined) {
			return this.petrolStations;
		}
		const filterValue = value.toLowerCase();
		return this.petrolStations.filter((option) => option.brand!.toLowerCase().includes(filterValue));
	}
}
