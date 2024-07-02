import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'translateServiceItemType',
	standalone: true,
})
export class TranslateServiceItemTypePipe implements PipeTransform {
	transform(value: string): string {
		switch (value) {
			case 'MOTOR_OIL':
				return 'Motorno olje';
			case 'AIR_FILTER':
				return 'Zračni filter';
			case 'CABIN_FILTER':
				return 'Kabinski filter';
			case 'SPARK_PLUGS':
				return 'Svečke';
			case 'BRAKE_FLUID':
				return 'Zavorna tekočina';
			default:
				return value;
		}
	}
}
