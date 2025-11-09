import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';

import { AfCardPropertiesDirective } from '../../directives/af-card-properties.directive';
import { AfCardComponent } from '../af-card/af-card.component';

@Component({
	selector: 'app-af-card-with-dot',
	imports: [AfCardComponent],
	templateUrl: './af-card-with-dot.component.html',
	styleUrl: './af-card-with-dot.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-card-with-dot',
		'[class.af-card-with-dot--odd]': 'odd()',
	},
})
export class AfCardWithDotComponent extends AfCardPropertiesDirective {
	readonly dot = input<'left' | 'right'>();
	readonly odd = input.required<boolean>();
}
