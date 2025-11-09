import { Injectable } from '@angular/core';

import { CostType } from '../../cost-type/entities/cost-type';

@Injectable({
	providedIn: 'root',
})
export class CostImageService {
	getCostImage(costType: CostType): string {
		switch (costType.id!) {
			case 1:
				return 'assets/icons/car-insurance.png';
			case 2:
				return 'assets/icons/ticket.png';
			case 3:
				return 'assets/icons/toll.png';
			case 4:
				return 'assets/icons/parking.png';
			case 5:
				return 'assets/icons/car-reg.png';
			case 6:
				return 'assets/icons/spare-parts.png';
			case 7:
				return 'assets/icons/car-service.png';
			case 8:
				return 'assets/icons/accessories.png';
			case 9:
				return 'assets/icons/other.png';
			case 10:
				return 'assets/tyre-change.png';
			default:
				return 'assets/icons/coins.png';
		}
	}
}
