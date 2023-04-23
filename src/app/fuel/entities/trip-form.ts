import { FormControl } from '@angular/forms';

export interface TripForm {
	cityDriving: FormControl<number | null>;
	ruralDriving: FormControl<number | null>;
	motorwayDriving: FormControl<number | null>;
	description: FormControl<string | null>;
}
