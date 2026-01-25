import { Directive, input } from '@angular/core';

@Directive({
	selector: '[appHighlight]',
	standalone: true,
	host: {
		'[class.highlight]': 'isHighlighted() || forceActive()',
		'[style.--highlight-color]': 'color()',
	},
})
export class HighlightDirective {
	color = input<string>();
	forceActive = input(false);
	isHighlighted = input(false, { alias: 'appHighlight' });
}
