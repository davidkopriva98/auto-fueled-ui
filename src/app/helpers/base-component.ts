import { DestroyRef, Directive, effect, inject, input, output, signal } from '@angular/core';
import { DeviceSizeService } from '../services/device-size.service';
import { PageProperties } from '../entities/page-properties';
import { v4 as uuidv4 } from 'uuid';

@Directive()
export class BaseComponent {
	title = input.required<string>();
	uuid = uuidv4();
	pageProperties = signal<PageProperties | undefined>(undefined);
	pagePropertiesOutput = output<PageProperties>({ alias: 'pageProperties' });
	protected destroy = inject(DestroyRef);
	protected deviceSize = inject(DeviceSizeService);

	constructor() {
		effect(() => {
			if (this.pageProperties() !== undefined) {
				this.pagePropertiesOutput.emit(this.pageProperties()!);
			}
		});
	}
}
