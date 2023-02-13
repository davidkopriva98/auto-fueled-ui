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

	calculatePrices(changed: 'ppl' | 'l' | 'p'): void {
		const litre = this.litresFormControl?.value;
		const ppl = this.pricePerLitreFormControl?.value;
		const totalPrice = this.totalCostFormControl?.value;

		switch (changed) {
			case 'ppl':
				if (litre && ppl) {
					this.calculatePrice(ppl, litre);
				} else if (ppl && totalPrice) {
					this.calculateLitres(totalPrice, ppl);
				}
				break;
			case 'l':
				if (litre && ppl) {
					this.calculatePrice(ppl, litre);
				} else if (litre && totalPrice) {
					this.calculatePricePerLitre(litre, totalPrice);
				}
				break;
			case 'p':
				if (litre && totalPrice) {
					this.calculatePricePerLitre(litre, totalPrice);
				} else if (ppl && totalPrice) {
					this.calculateLitres(totalPrice, ppl);
				}
				break;
		}
	}

	private calculatePrice(litre: number, ppl: number): void {
		this.totalCostFormControl?.setValue(roundTo(litre * ppl, 2));
	}

	private calculateLitres(totalPrice: number, ppl: number): void {
		this.litresFormControl?.setValue(roundTo(totalPrice / ppl, 2));
	}

	private calculatePricePerLitre(litre: number, totalPrice: number): void {
		this.pricePerLitreFormControl?.setValue(roundTo(totalPrice / litre, 3));
	}
}
