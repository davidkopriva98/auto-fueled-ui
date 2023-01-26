import { Component, Input } from '@angular/core';
import { Consumption } from '../../entities/consumption';

@Component({
	selector: 'app-consumption-card',
	templateUrl: './consumption-card.component.html',
	styleUrls: ['./consumption-card.component.scss'],
})
export class ConsumptionCardComponent {
	@Input() consumption?: Consumption;
}
