import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
	name: 'fileName',
	standalone: true,
})
export class FileNamePipe implements PipeTransform {
	transform(value: string): string {
		const lastSlash = value.lastIndexOf('/');
		return value.substring(lastSlash + 1);
	}
}
