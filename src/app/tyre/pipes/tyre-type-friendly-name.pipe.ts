import { Pipe, PipeTransform } from '@angular/core';
import { TyreType } from '../helpers/tyre-type';

@Pipe({
    name: 'tyreTypeFriendlyName',
    standalone: true,
})
export class TyreTypeFriendlyNamePipe implements PipeTransform {
	transform(value: TyreType): string {
		switch (value) {
			case TyreType.SUMMER:
				return 'Poletna';
			case TyreType.WINTER:
				return 'Zimska';
			case TyreType.ALL_SEASON:
				return 'Celoletna';
			case TyreType.OTHER:
				return 'Drugo';
		}
	}
}
