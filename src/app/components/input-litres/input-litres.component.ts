import {
	ChangeDetectionStrategy,
	ChangeDetectorRef,
	Component,
	EventEmitter,
	Input,
	OnDestroy,
	OnInit,
	Output,
} from '@angular/core';
import { roundTo } from 'round-to';
import { FormControl } from '@angular/forms';
import { Subscription } from 'rxjs';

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
	@Input() triggerErrors?: EventEmitter<unknown>;
	@Input() disableOnlinePrice = false;
	@Output() calculateConsumption = new EventEmitter<undefined>();
	@Output() retrievePricePerLitre = new EventEmitter<undefined>();

	private eventSubscription?: Subscription;

	constructor(private cd: ChangeDetectorRef) {}

	ngOnDestroy(): void {
		if (this.eventSubscription) {
			this.eventSubscription.unsubscribe();
			this.eventSubscription = undefined;
		}
	}

	ngOnInit(): void {
		if (this.triggerErrors !== undefined) {
			this.eventSubscription = this.triggerErrors.subscribe(() => {
				this.cd.detectChanges();
			});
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
