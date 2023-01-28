import { Component, Input } from '@angular/core';
import { Consumption } from '../../entities/consumption';

@Component({
	selector: 'app-consumption-card',
	templateUrl: './consumption-card.component.html',
	styleUrls: ['./consumption-card.component.scss'],
})
export class ConsumptionCardComponent {
	@Input() consumption?: Consumption;
	@Input() prevConsumption?: number;

	get consumptionColour() {
		console.log(this.consumption?.consumption, this.prevConsumption);
		return {
			same: this.prevConsumption !== null && this.consumption?.consumption === this.prevConsumption,
			worse: this.prevConsumption !== null && this.consumption?.consumption! > this.prevConsumption!,
			better: this.prevConsumption !== null && this.consumption?.consumption! < this.prevConsumption!,
		};
	}
}
