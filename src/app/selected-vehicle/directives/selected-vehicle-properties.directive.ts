import { computed, Directive } from '@angular/core';

import { BaseComponent } from '../../helpers/base-component';

@Directive()
export class SelectedVehiclePropertiesDirective extends BaseComponent {
	readonly horizontalPadding = computed(() => (this.deviceSize.isHandset() ? 'medium' : 'extra-large'));
	readonly verticalPadding = computed(() => (this.deviceSize.isHandset() ? 'small' : 'large'));

	constructor() {
		super();
	}
}
