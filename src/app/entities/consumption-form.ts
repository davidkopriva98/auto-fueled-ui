import { FormControl } from '@angular/forms';

export interface ConsumptionForm {
	trip: FormControl<number | null>;
	start: FormControl<number | null>;
	end: FormControl<number | null>;
	consumption: FormControl<number | null>;
	date: FormControl<Date | null>;
	cityDriving: FormControl<boolean>;
	ruralDriving: FormControl<boolean>;
	motorwayDriving: FormControl<boolean>;
	stuckInQueues: FormControl<boolean>;
	ecoDriving: FormControl<boolean>;
	spiritedDriving: FormControl<boolean>;
	normalDriving: FormControl<boolean>;
	description: FormControl<string | null>;
	firstFuel: FormControl<boolean>;
}
