import { Pipe, PipeTransform } from '@angular/core';
import { format } from 'date-fns';
import { sl } from 'date-fns/locale';

@Pipe({
    name: 'dateFns',
    standalone: true,
})
export class DateFnsPipe implements PipeTransform {
	transform(value: Date | string, formatting: string): string | null {
		let date: Date;
		if (value?.constructor === String) {
			date = new Date(value);
		} else {
			date = value as Date;
		}
		return format(date, formatting, { locale: sl });
	}
}
