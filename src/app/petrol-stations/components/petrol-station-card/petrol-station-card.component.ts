import { Component, Input } from '@angular/core';
import { PetrolStation } from '../../../entities/petrol-station';

@Component({
	selector: 'app-petrol-station-card',
	templateUrl: './petrol-station-card.component.html',
	styleUrls: ['./petrol-station-card.component.scss'],
})
export class PetrolStationCardComponent {
	@Input() petrolStation?: PetrolStation;
}
