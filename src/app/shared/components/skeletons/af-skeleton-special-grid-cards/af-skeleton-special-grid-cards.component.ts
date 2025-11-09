import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

import { AfGridComponent } from '../../af-grid/af-grid.component';
import { AfSkeletonCardComponent } from '../af-skeleton-card/af-skeleton-card.component';
import { AfSkeletonGridCardsComponent } from '../af-skeleton-grid-cards/af-skeleton-grid-cards.component';

@Component({
	selector: 'app-af-skeleton-special-grid-cards',
	imports: [AfGridComponent, AfSkeletonCardComponent],
	templateUrl: './af-skeleton-special-grid-cards.component.html',
	styleUrl: './af-skeleton-special-grid-cards.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-skeleton-special-grid-cards',
		'[class.af-skeleton-special-grid-cards--main-area]': 'applyMainGridArea()',
	},
})
export class AfSkeletonSpecialGridCardsComponent extends AfSkeletonGridCardsComponent {}
