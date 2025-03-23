import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
	ViewEncapsulation,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-af-label-value',
	imports: [MatIcon],
	templateUrl: './af-label-value.component.html',
	styleUrl: './af-label-value.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-label-value',
		'[style.gap]': 'gapStyle()',
	},
})
export class AfLabelValueComponent {
	readonly iconName = input<string>();
	readonly label = input<string>();
	readonly value = input<string | number>();
	readonly unit = input<string>();
	readonly gap = input<'none' | 'small' | 'medium' | 'large' | 'extra-large' | 'half-ch'>('small');
	readonly fillIcon = input(false, { transform: booleanAttribute });
	readonly colourIcon = input<string>();

	readonly gapStyle = computed(() => `var(--af-gap-${this.gap()})`);
}
