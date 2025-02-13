import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';
import { AfCommonPropertiesDirective } from '../../directives/af-common-properties.directive';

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
		'[class]': '[gapClass(), paddingClass()]',
		'[style]':
			'{"grid-template-columns": gridTemplateColumns(), "grid-template-rows": gridTemplateRows(), "grid-auto-rows": gridAutoRows()}',
	},
})
export class AfGridComponent extends AfCommonPropertiesDirective {
	readonly allowOverflow = input(true);
	readonly gridTemplateColumns = input<string>();
	readonly gridTemplateRows = input<string>();
	readonly gridAutoRows = input<string>();
	readonly gridTemplateAreas = input<string>();

	readonly gapClass = computed(() => `af-grid--gap-${this.gap()}`);
	readonly paddingClass = computed(() => `af-grid--padding-${this.padding()}`);
	readonly overflowClass = computed(() => `af-grid--padding-${this.padding()}`);
}
