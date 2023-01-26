import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { roundTo } from 'round-to';
import { FormControl } from '@angular/forms';

@Component({
	selector: 'app-input-litres',
	templateUrl: './input-litres.component.html',
	styleUrls: ['./input-litres.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputLitresComponent {
	@Input() showConsumption = true;
	@Input() litresFormControl?: FormControl<number | null>;
	@Input() pricePerLitreFormControl?: FormControl<number | null>;
	@Input() totalCostFormControl?: FormControl<number | null>;
	@Input() consumptionFormControl?: FormControl<number | null>;
	@Input() tripFormControl?: FormControl<number | null>;
	@Output() calculateConsumption = new EventEmitter<undefined>();

	constructor() {}

	calculatePrices(): void {
		const litre = this.litresFormControl?.value;
		const ppl = this.pricePerLitreFormControl?.value;
		const totalPrice = this.totalCostFormControl?.value;

		if (litre && ppl) {
			this.totalCostFormControl?.setValue(roundTo(litre * ppl, 2));
		} else if (ppl && totalPrice) {
			this.litresFormControl?.setValue(roundTo(totalPrice / ppl, 2));
		} else if (litre && totalPrice) {
			this.pricePerLitreFormControl?.setValue(roundTo(totalPrice / litre, 3));
		}
	}
}
