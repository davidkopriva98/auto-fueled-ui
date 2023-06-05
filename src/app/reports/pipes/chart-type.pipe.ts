import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'chartType',
	standalone: true,
})
export class ChartTypePipe implements PipeTransform {
	transform(value: string): string {
		if (value === 'consumption') {
			return 'poraba';
		} else if (value === 'fuel-price') {
			return 'Cena goriva';
		}
		return '?';
	}
}
