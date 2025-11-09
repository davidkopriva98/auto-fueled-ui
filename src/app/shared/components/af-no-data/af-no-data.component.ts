import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, numberAttribute, ViewEncapsulation } from '@angular/core';

@Component({
	selector: 'app-af-no-data',
	imports: [NgOptimizedImage],
	templateUrl: './af-no-data.component.html',
	styleUrl: './af-no-data.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: { class: 'af-no-data', '[class.unlimited-width]': 'unlimitedWidth()' },
})
export class AfNoDataComponent {
	readonly imgSrc = input.required<string>();
	readonly imgHeight = input.required({ transform: numberAttribute });
	readonly imgWidth = input.required({ transform: numberAttribute });
	readonly unlimitedWidth = input.required<boolean>();
	readonly title = input.required<string>();
	readonly subtitle = input<string>();
}
