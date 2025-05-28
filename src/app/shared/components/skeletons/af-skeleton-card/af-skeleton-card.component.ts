import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
	numberAttribute,
	ViewEncapsulation,
} from '@angular/core';

@Component({
	selector: 'app-af-skeleton-card',
	imports: [],
	templateUrl: './af-skeleton-card.component.html',
	styleUrl: './af-skeleton-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: { class: 'af-skeleton-card', '[class.af-skeleton-card--neutral]': 'neutral()' },
})
export class AfSkeletonCardComponent {
	readonly neutral = input(false, { transform: (v) => booleanAttribute(v) });
	readonly squareLine = input(false, { transform: (v) => booleanAttribute(v) });
	readonly numOfBigLines = input(0, { transform: (v) => numberAttribute(v) });
	readonly numOfLines = input(0, { transform: (v) => numberAttribute(v) });
	protected readonly bigLineArray = computed(() => [...Array(this.numOfBigLines()).keys()]);
	protected readonly lineArray = computed(() => [...Array(this.numOfLines()).keys()]);
}
