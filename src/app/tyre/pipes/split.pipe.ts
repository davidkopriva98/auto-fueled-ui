import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'split',
	standalone: true,
})
export class SplitPipe implements PipeTransform {
	transform(value: string, delimiter = ','): string[] {
		return value.split(delimiter);
	}
}
