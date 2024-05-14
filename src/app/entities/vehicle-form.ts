import { FormControl } from '@angular/forms';

export interface VehicleForm {
	make: FormControl<string>;
	model: FormControl<string>;
	newImage: FormControl<string | ArrayBuffer | undefined>;
	replaceImage: FormControl<boolean>;
	fuelType: FormControl<string | null>;
}
