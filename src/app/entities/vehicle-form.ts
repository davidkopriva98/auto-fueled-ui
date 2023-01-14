import { FormControl } from '@angular/forms';

export interface VehicleForm {
	make: FormControl<string>;
	model: FormControl<string>;
	image: FormControl<File | null>;
}
