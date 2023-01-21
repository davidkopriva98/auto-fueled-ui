import { FormControl } from '@angular/forms';

export interface FuelForm {
	trip: FormControl<number | null>;
	start: FormControl<number | null>;
	end: FormControl<number | null>;
	date: FormControl<Date>;
	litres: FormControl<number | null>;
	pricePerLitre: FormControl<number | null>;
	totalPrice: FormControl<number | null>;
	lat: FormControl<number | null>;
	lon: FormControl<number | null>;
	location: FormControl<string | null>;
	consumption: FormControl<number | null>;
	cityDriving: FormControl<boolean>;
	ruralDriving: FormControl<boolean>;
	motorwayDriving: FormControl<boolean>;
	stuckInQueues: FormControl<boolean>;
	ecoDriving: FormControl<boolean>;
	spiritedDriving: FormControl<boolean>;
	normalDriving: FormControl<boolean>;
	firstFuel: FormControl<boolean>;
	description: FormControl<string | null>;
}
