import { FormControl } from '@angular/forms';

import { CostType } from '../../cost-type/entities/cost-type';

export interface CostForm {
	name: FormControl<string>;
	location: FormControl<string | null>;
	date: FormControl<Date>;
	refundDate: FormControl<Date | null>;
	odo: FormControl<number | null>;
	latitude: FormControl<number | null>;
	longitude: FormControl<number | null>;
	description: FormControl<string | null>;
	costType: FormControl<CostType | null>;
	sumPrice: FormControl<number | null>;
	refundAmount: FormControl<number | null>;
}
