import { FormControl } from '@angular/forms';
import { Tyre } from './tyre';

export interface TyreChangeForm {
	date: FormControl<Date>;
	kilometres: FormControl<number | null>;
	fromTyre: FormControl<Tyre | null>;
	toTyre: FormControl<Tyre | null>;
	description: FormControl<string | null>;
}
