import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
	ViewEncapsulation,
} from '@angular/core';
import { AfCommonGridPropertiesDirective } from '../../directives/af-common-grid-properties.directive';
import { AlignItems } from '../../types/align-items.type';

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
		'[class]': '[gapClass(), gapColumnClass(), gapRowClass(), paddingClass()]',
		'[style]':
			'{"align-items": alignItems(), "grid-template-areas": gridTemplateAreas(), "grid-template-columns": gridTemplateColumns(), "grid-template-rows": gridTemplateRows(), "grid-auto-rows": gridAutoRows(), "padding-top": topPadding()}',
	},
})
export class AfGridComponent extends AfCommonGridPropertiesDirective {
	readonly alignItems = input<AlignItems>();
	readonly allowOverflow = input(true, { transform: (v) => booleanAttribute(v) });
	readonly topPadding = input<string>();
	readonly gapClass = computed(() => `af-grid--gap-${this.gap()}`);
	readonly gapColumnClass = computed(() => {
		if (this.gridColumnGap() !== undefined) {
			return `af-grid--column-gap-${this.gridColumnGap()}`;
		}
		return '';
	});
	readonly gapRowClass = computed(() => {
		if (this.gridRowGap() !== undefined) {
			return `af-grid--row-gap-${this.gridRowGap()}`;
		}
		return '';
	});
	readonly paddingClass = computed(() => `af-grid--padding-${this.padding()}`);
}
