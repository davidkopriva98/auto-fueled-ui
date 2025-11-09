import { FormControl } from '@angular/forms';

import { Country } from './country';
import { PetrolStation } from './petrol-station';

export interface ConsumptionAndStopForm {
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
	countryCode: FormControl<Country | null>;
	firstFuel: FormControl<boolean>;
}
