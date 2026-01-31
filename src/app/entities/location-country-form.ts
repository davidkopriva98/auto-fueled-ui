import { FormControl } from '@angular/forms';

import { Country } from './country';

export interface LocationCountryForm {
	countryCode: FormControl<Country | null>;
	lat: FormControl<number | null>;
	lon: FormControl<number | null>;
	location: FormControl<string | null>;
}
