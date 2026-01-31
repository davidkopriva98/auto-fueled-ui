import { FormControl } from '@angular/forms';

import { LocationCountryForm } from './location-country-form';
import { PetrolStation } from './petrol-station';

export interface ConsumptionAndStopForm extends LocationCountryForm {
	trip: FormControl<number | null>;
	start: FormControl<number | null>;
	end: FormControl<number | null>;
	date: FormControl<Date>;
	litres: FormControl<number | null>;
	pricePerLitre: FormControl<number | null>;
	totalPrice: FormControl<number | null>;
	cityDriving: FormControl<number | null>;
	ruralDriving: FormControl<number | null>;
	motorwayDriving: FormControl<number | null>;
	stuckInQueues: FormControl<boolean>;
	ecoDriving: FormControl<boolean>;
	spiritedDriving: FormControl<boolean>;
	normalDriving: FormControl<boolean>;
	roofBox: FormControl<boolean>;
	description: FormControl<string | null>;
	petrolStation: FormControl<PetrolStation | null>;
	firstFuel: FormControl<boolean>;
}
