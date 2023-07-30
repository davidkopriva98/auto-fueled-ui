import { FormControl } from '@angular/forms';
import { TyreType } from '../helpers/tyre-type';

export interface TyreForm {
	make: FormControl<string | null>;
	model: FormControl<string | null>;
	size: FormControl<string | null>;
	retired: FormControl<boolean>;
	location: FormControl<string[] | null>;
	type: FormControl<TyreType | null>;
	description: FormControl<string | null>;
	distanceDriven: FormControl<number | null>;
}
