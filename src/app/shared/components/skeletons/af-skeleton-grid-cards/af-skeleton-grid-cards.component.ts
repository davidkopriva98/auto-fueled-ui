import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	input,
	numberAttribute,
	ViewEncapsulation,
} from '@angular/core';

import { AfCommonGridPropertiesDirective } from '../../../directives/af-common-grid-properties.directive';
import { AfGridComponent } from '../../af-grid/af-grid.component';
import { AfSkeletonCardComponent } from '../af-skeleton-card/af-skeleton-card.component';

@Component({
	selector: 'app-af-skeleton-grid-cards',
	imports: [AfGridComponent, AfSkeletonCardComponent],
	templateUrl: './af-skeleton-grid-cards.component.html',
	styleUrl: './af-skeleton-grid-cards.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-skeleton-grid-cards',
		'[class.af-skeleton-grid-cards--main-area]': 'applyMainGridArea()',
	},
})
export class AfSkeletonGridCardsComponent extends AfCommonGridPropertiesDirective {
	readonly skeletonHeight = input('400px');
	readonly squareLine = input(false, { transform: (v) => booleanAttribute(v) });
	readonly numOfBigLines = input(0, { transform: (v) => numberAttribute(v) });
	readonly numOfLines = input(0, { transform: (v) => numberAttribute(v) });
	protected readonly skeletonArray = [...Array(50).keys()];
}
