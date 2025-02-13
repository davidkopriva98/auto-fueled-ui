import { Directive, input } from '@angular/core';

@Directive()
export class AfCommonPropertiesDirective {
	readonly gap = input<'none' | 'small' | 'medium' | 'large' | 'extra-large'>('medium');
	readonly padding = input<'none' | 'small' | 'medium' | 'large' | 'extra-large'>('large');
	readonly margin = input<'none' | 'small' | 'medium' | 'large' | 'extra-large'>('none');
}
