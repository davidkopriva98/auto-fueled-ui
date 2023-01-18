import { FormControl } from '@angular/forms';

export interface VehicleForm {
	make: FormControl<string>;
	model: FormControl<string>;
	image: FormControl<string | ArrayBuffer | null>;
}
