import { booleanAttribute, Directive, input } from '@angular/core';

import { Gap } from '../types/gap.type';
import { AfCommonPropertiesDirective } from './af-common-properties.directive';

@Directive()
export class AfCommonGridPropertiesDirective extends AfCommonPropertiesDirective {
	readonly applyMainGridArea = input(false, { transform: (v) => booleanAttribute(v) });
	readonly gridTemplateColumns = input<string>();
	readonly gridTemplateRows = input<string>();
	readonly gridAutoRows = input<string>();
	readonly gridTemplateAreas = input<string>();
	readonly gridRowGap = input<Gap>();
	readonly gridColumnGap = input<Gap>();
}
