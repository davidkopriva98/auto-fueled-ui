import { booleanAttribute, computed, Directive, input } from '@angular/core';

import { AfCommonPropertiesDirective } from './af-common-properties.directive';

@Directive({
	selector: '[appAfCardProperties]',
})
export class AfCardPropertiesDirective extends AfCommonPropertiesDirective {
	readonly display = input.required<'grid' | 'flex'>();

	readonly flexOne = input(false, { transform: booleanAttribute });
	readonly neutral = input(false, { transform: booleanAttribute });
	readonly overflow = input<string>();

	readonly gapClass = computed(() => `af-card--gap-${this.gap()}`);
	readonly paddingClass = computed(() => `af-card--padding-${this.padding()}`);
	readonly marginClass = computed(() => `af-card--margin-${this.margin()}`);
	readonly boxShadowProperty = computed(() => (this.level() ? `var(--mat-sys-level${this.level()})` : undefined));
}
