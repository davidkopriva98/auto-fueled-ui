import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
	ViewEncapsulation,
} from '@angular/core';
import { AfCommonPropertiesDirective } from '../../directives/af-common-properties.directive';

@Component({
	selector: 'app-af-card',
	imports: [],
	templateUrl: './af-card.component.html',
	styleUrl: './af-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-card',
		'[class.af-card--flex-one]': 'flexOne()',
		'[class.af-card--neutral]': 'neutral()',
		'[class.af-card--flex]': 'display() === "flex"',
		'[class.af-card--grid]': 'display() === "grid"',
		'[class]': '[gapClass(), paddingClass(), marginClass()]',
		'[style.overflow]': 'overflow()',
		'[style.box-shadow]': 'boxShadowProperty()',
	},
})
export class AfCardComponent extends AfCommonPropertiesDirective {
	readonly display = input.required<'grid' | 'flex'>();

	readonly flexOne = input(false, { transform: (v) => booleanAttribute(v) });
	readonly neutral = input(false, { transform: (v) => booleanAttribute(v) });
	readonly overflow = input<string>();

	readonly gapClass = computed(() => `af-card--gap-${this.gap()}`);
	readonly paddingClass = computed(() => `af-card--padding-${this.padding()}`);
	readonly marginClass = computed(() => `af-card--margin-${this.margin()}`);
	readonly boxShadowProperty = computed(() => (this.level() ? `var(--mat-sys-level${this.level()})` : undefined));
}
