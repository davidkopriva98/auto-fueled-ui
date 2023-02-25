import { FormControl } from '@angular/forms';

export interface SeverityForm {
	min?: FormControl<number | null>;
	max?: FormControl<number | null>;
	hex: FormControl<string>;
}
