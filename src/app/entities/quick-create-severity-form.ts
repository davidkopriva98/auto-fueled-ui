import { FormControl } from '@angular/forms';

export interface QuickCreateSeverityForm {
	veryGreen?: FormControl<number | null>;
	green?: FormControl<number | null>;
	yellow?: FormControl<number | null>;
	orange?: FormControl<number | null>;
	red?: FormControl<number | null>;
}
