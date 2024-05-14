import { FormControl } from '@angular/forms';

export interface PetrolStationForm {
	brand: FormControl<string>;
	newImage: FormControl<string | ArrayBuffer | undefined>;
	replaceImage: FormControl<boolean>;
}
