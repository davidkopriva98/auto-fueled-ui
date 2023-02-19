import { Component, Input, OnInit } from '@angular/core';
import { Consumption } from '../../entities/consumption';

@Component({
	selector: 'app-consumption-card',
	templateUrl: './consumption-card.component.html',
	styleUrls: ['./consumption-card.component.scss'],
})
export class ConsumptionCardComponent implements OnInit {
	@Input() consumption?: Consumption;
	@Input() prevConsumption?: number;
	@Input() sortDescending = true;

	get consumptionColour() {
		return {
			same: this.prevConsumption !== null && this.consumption?.consumption === this.prevConsumption,
			worse: this.prevConsumption !== null && this.consumption?.consumption! > this.prevConsumption!,
			better: this.prevConsumption !== null && this.consumption?.consumption! < this.prevConsumption!,
		};
	}

	ngOnInit() {
		if (this.consumption) {
			const stops = this.consumption.stopDtos;
			stops.sort((a, b) => {
				if (this.sortDescending) {
					return Date.parse(b.date) - Date.parse(a.date);
				} else {
					return Date.parse(a.date) - Date.parse(b.date);
				}
			});
			this.consumption.stopDtos = stops;
		}
	}
}
