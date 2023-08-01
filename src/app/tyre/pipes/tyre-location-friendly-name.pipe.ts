import { Pipe, PipeTransform } from '@angular/core';
import { TyreLocationEnum } from '../helpers/tyre-location-enum';

@Pipe({
	name: 'tyreLocationFriendlyName',
	standalone: true,
})
export class TyreLocationFriendlyNamePipe implements PipeTransform {
	transform(value: string): string {
		const enumValue = <TyreLocationEnum>value.toLowerCase();

		switch (enumValue) {
			case TyreLocationEnum.FRONT.valueOf():
				return 'Spredaj';
			case TyreLocationEnum.FRONT_RIGHT.valueOf():
				return 'Spredaj desno';
			case TyreLocationEnum.FRONT_LEFT.valueOf():
				return 'Spredaj levo';
			case TyreLocationEnum.REAR.valueOf():
				return 'Zadaj';
			case TyreLocationEnum.REAR_LEFT.valueOf():
				return 'Zadaj levo';
			case TyreLocationEnum.REAR_RIGHT.valueOf():
				return 'Zadaj desno';
			default:
				return '????';
		}
	}
}
