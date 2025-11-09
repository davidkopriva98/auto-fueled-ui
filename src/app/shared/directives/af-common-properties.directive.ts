import { Directive, input, numberAttribute } from '@angular/core';

import { Gap } from '../types/gap.type';
import { AfMarginPaddingPropertiesDirective } from './af-margin-padding-properties.directive';

@Directive()
export class AfCommonPropertiesDirective extends AfMarginPaddingPropertiesDirective {
	readonly gap = input<Gap>('medium');
	readonly level = input(undefined, { transform: (v) => numberAttribute(v, undefined) });
}
