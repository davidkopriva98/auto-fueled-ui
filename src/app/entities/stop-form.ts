import { FormControl } from '@angular/forms';

import { LocationCountryForm } from './location-country-form';
import { PetrolStation } from './petrol-station';

export interface StopForm extends LocationCountryForm {
	date: FormControl<Date | null>;
	litres: FormControl<number | null>;
	pricePerLitre: FormControl<number | null>;
	totalPrice: FormControl<number | null>;
	petrolStation: FormControl<PetrolStation | null>;
}
