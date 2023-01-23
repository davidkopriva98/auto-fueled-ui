import { Component, Input } from '@angular/core';
import { Fuel } from '../../entities/fuel';

@Component({
	selector: 'app-consumption-card',
	templateUrl: './consumption-card.component.html',
	styleUrls: ['./consumption-card.component.scss'],
})
export class ConsumptionCardComponent {
	@Input() fuel?: Fuel;
}
