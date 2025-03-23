import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
	ViewEncapsulation,
} from '@angular/core';
import { AfCommonGridPropertiesDirective } from '../../directives/af-common-grid-properties.directive';

@Component({
	selector: 'app-af-grid',
	imports: [],
	templateUrl: './af-grid.component.html',
	styleUrl: './af-grid.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-grid',
		'[class.af-grid--overflow]': 'allowOverflow()',
		'[class.af-grid--main-area]': 'applyMainGridArea()',
		'[class]': '[gapClass(), paddingClass()]',
		'[style]':
			'{"grid-template-columns": gridTemplateColumns(), "grid-template-rows": gridTemplateRows(), "grid-auto-rows": gridAutoRows(), "padding-top": topPadding()}',
	},
})
export class AfGridComponent extends AfCommonGridPropertiesDirective {
	readonly allowOverflow = input(true, { transform: (v) => booleanAttribute(v) });
	readonly topPadding = input<string>();
	readonly gapClass = computed(() => `af-grid--gap-${this.gap()}`);
	readonly paddingClass = computed(() => `af-grid--padding-${this.padding()}`);
}
