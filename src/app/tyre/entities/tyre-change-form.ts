import { FormControl, FormGroup } from '@angular/forms';

import { Tyre } from './tyre';

export interface TyreChangeForm {
	date: FormControl<Date>;
	odo: FormControl<number | null>;
	description: FormControl<string | null>;
	location: FormControl<string | null>;
	fromTo: FormGroup<{ fromTyre: FormControl<Tyre | undefined>; toTyre: FormControl<Tyre | undefined> }>;
}
