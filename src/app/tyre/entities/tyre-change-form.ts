import { FormControl } from '@angular/forms';

export interface TyreChangeForm {
	date: FormControl<Date>;
	odo: FormControl<number | null>;
	description: FormControl<string | null>;
	location: FormControl<string | null>;
}
