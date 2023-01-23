import { FormControl } from '@angular/forms';

export interface StopForm {
	date: FormControl<Date>;
	litres: FormControl<number | null>;
	pricePerLitre: FormControl<number | null>;
	totalPrice: FormControl<number | null>;
	lat: FormControl<number | null>;
	lon: FormControl<number | null>;
	location: FormControl<string | null>;
}
