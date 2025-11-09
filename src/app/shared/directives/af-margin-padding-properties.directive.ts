import { Directive, input } from '@angular/core';

import { Gap } from '../types/gap.type';

@Directive()
export class AfMarginPaddingPropertiesDirective {
	readonly padding = input<Gap>('large');
	readonly margin = input<Gap>('none');
}
