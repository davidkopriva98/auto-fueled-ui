import { computed, DestroyRef, Directive, inject, input } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';

import { DeviceSizeService } from '../services/device-size.service';
import { Gap } from '../shared/types/gap.type';

@Directive()
export class BaseComponent {
	readonly title = input.required<string>();
	uuid = uuidv4();
	readonly gridPadding;
	protected destroy = inject(DestroyRef);
	protected deviceSize = inject(DeviceSizeService);
	readonly cardMargin = computed<Gap>(() => (this.deviceSize.isHandset() ? 'medium' : 'extra-large'));

	constructor(handsetGap: Gap = 'large', notHandsetGap: Gap = 'extra-large') {
		this.gridPadding = computed<Gap>(() => (this.deviceSize.isHandset() ? handsetGap : notHandsetGap));
	}
}
