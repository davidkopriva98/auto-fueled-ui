import { FormControl } from '@angular/forms';

export interface TyreChangeForm {
	date: FormControl<Date>;
	kilometres: FormControl<number | null>;
	description: FormControl<string | null>;
}
