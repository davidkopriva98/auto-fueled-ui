import { FormControl } from '@angular/forms';

import { Country } from './country';
import { PetrolStation } from './petrol-station';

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
