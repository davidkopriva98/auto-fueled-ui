import { Directive, input, numberAttribute } from '@angular/core';
import { AfMarginPaddingPropertiesDirective } from './af-margin-padding-properties.directive';
import { Gap } from '../types/gap.type';

@Directive()
export class AfCommonPropertiesDirective extends AfMarginPaddingPropertiesDirective {
	readonly gap = input<Gap>('medium');
	readonly level = input(undefined, { transform: (v) => numberAttribute(v, undefined) });
}
