import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
	selector: 'app-af-skeleton-card',
	imports: [],
	templateUrl: './af-skeleton-card.component.html',
	styleUrl: './af-skeleton-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: { class: 'af-skeleton-card' },
})
export class AfSkeletonCardComponent {}
