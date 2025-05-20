import { computed, DestroyRef, Directive, inject, input, output, signal } from '@angular/core';
import { DeviceSizeService } from '../services/device-size.service';
import { PageProperties } from '../entities/page-properties';
import { v4 as uuidv4 } from 'uuid';
import { Gap } from '../shared/types/gap.type';

@Directive()
export class BaseComponent {
	readonly title = input.required<string>();
	uuid = uuidv4();
	pageProperties = signal<PageProperties | undefined>(undefined);
	pagePropertiesOutput = output<PageProperties>({ alias: 'pageProperties' });
	readonly gridPadding;
	protected destroy = inject(DestroyRef);
	protected deviceSize = inject(DeviceSizeService);
	readonly cardMargin = computed<Gap>(() => (this.deviceSize.isHandset() ? 'medium' : 'extra-large'));

	constructor(handsetGap: Gap = 'large', notHandsetGap: Gap = 'extra-large') {
		this.gridPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? handsetGap : notHandsetGap));
	}
}
