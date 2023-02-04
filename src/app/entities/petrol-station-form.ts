import { FormControl } from '@angular/forms';

export interface PetrolStationForm {
	brand: FormControl<string>;
	image: FormControl<string | ArrayBuffer | null>;
}
