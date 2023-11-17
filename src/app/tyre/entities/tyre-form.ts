import { FormControl } from '@angular/forms';
import { TyreType } from '../helpers/tyre-type';

export interface TyreForm {
	make: FormControl<string | null>;
	model: FormControl<string | null>;
	size: FormControl<string | null>;
	retired: FormControl<boolean>;
	position: FormControl<string | null>;
	onVehicle: FormControl<boolean>;
	type: FormControl<TyreType | null>;
	description: FormControl<string | null>;
	distanceDriven: FormControl<number | null>;
}
