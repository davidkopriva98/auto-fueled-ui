import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';
import { AfCardPropertiesDirective } from '../../directives/af-card-properties.directive';
import { RouterLink, UrlTree } from '@angular/router';

@Component({
	selector: 'app-af-card',
	imports: [RouterLink],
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
export class AfCardComponent extends AfCardPropertiesDirective {
	readonly link = input<any[] | string | UrlTree | null | undefined>();
}
