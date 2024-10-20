import { FormControl } from '@angular/forms';

export interface SavedRouteForm {
	name: FormControl<string>;
	cityDriving: FormControl<number | null>;
	ruralDriving: FormControl<number | null>;
	motorwayDriving: FormControl<number | null>;
}
