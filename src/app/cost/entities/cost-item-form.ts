import { FormControl } from '@angular/forms';

export interface CostItemForm {
	name: FormControl<string>;
	quantity: FormControl<number>;
	price: FormControl<number | null>;
	sumPrice: FormControl<number | null>;
	description: FormControl<string | null>;
}
