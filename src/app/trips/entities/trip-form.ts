import { FormControl } from '@angular/forms';

export interface TripForm {
	name: FormControl<string>;
	shortName: FormControl<string | null>;
	start: FormControl<string>;
	finish: FormControl<string>;
	comingBack: FormControl<boolean>;
	cityDriving: FormControl<number | null>;
	ruralDriving: FormControl<number | null>;
	motorwayDriving: FormControl<number | null>;
	temporary: FormControl<boolean>;
}
