import { ChangeDetectionStrategy, Component, Input, OnDestroy, OnInit } from '@angular/core';
import { roundTo } from 'round-to';
import { FormControl } from '@angular/forms';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
	selector: 'app-input-litres',
	templateUrl: './input-litres.component.html',
	styleUrls: ['./input-litres.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputLitresComponent implements OnInit, OnDestroy {
	@Input() showConsumption = true;
	@Input() litresFormControl?: FormControl<number | null>;
	@Input() pricePerLitreFormControl?: FormControl<number | null>;
	@Input() totalCostFormControl?: FormControl<number | null>;
	@Input() consumptionFormControl?: FormControl<number | null>;
	@Input() tripFormControl?: FormControl<number | null>;
	@Input() triggerCalculate?: BehaviorSubject<undefined>;
	private triggerSubscription?: Subscription;

	constructor() {}

	ngOnInit(): void {
		if (this.triggerCalculate) {
			this.triggerSubscription = this.triggerCalculate.subscribe(() => this.calculateConsumption());
		}
	}

	ngOnDestroy(): void {
		if (this.triggerSubscription) {
			this.triggerSubscription.unsubscribe();
			this.triggerSubscription = undefined;
		}
	}

	calculateConsumption(): void {
		const litre = this.litresFormControl?.value;
		const trip = this.tripFormControl?.value;
		if (litre && trip) {
			this.consumptionFormControl?.setValue(roundTo((litre / trip) * 100, 2));
		}
	}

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
