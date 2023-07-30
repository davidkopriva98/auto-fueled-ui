import { Pipe, PipeTransform } from '@angular/core';
import { TyreLocation } from '../helpers/tyre-location';

@Pipe({
	name: 'tyreLocationFriendlyName',
	standalone: true,
})
export class TyreLocationFriendlyNamePipe implements PipeTransform {
	transform(value: TyreLocation): string {
		switch (value) {
			case TyreLocation.FRONT:
				return 'Spredaj';
			case TyreLocation.FRONT_RIGHT:
				return 'Spredaj desno';
			case TyreLocation.FRONT_LEFT:
				return 'Spredaj levo';
			case TyreLocation.REAR:
				return 'Zadaj';
			case TyreLocation.REAR_LEFT:
				return 'Zadaj levo';
			case TyreLocation.REAR_RIGHT:
				return 'Zadaj desno';
			default:
				return '????';
		}
	}
}
