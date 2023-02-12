import { FormControl } from '@angular/forms';
import { PetrolStation } from './petrol-station';
import { Country } from './country';

export interface StopForm {
	date: FormControl<Date | null>;
	litres: FormControl<number | null>;
	pricePerLitre: FormControl<number | null>;
	totalPrice: FormControl<number | null>;
	lat: FormControl<number | null>;
	lon: FormControl<number | null>;
	location: FormControl<string | null>;
	petrolStation: FormControl<PetrolStation | null>;
	countryCode: FormControl<Country | null>;
}
