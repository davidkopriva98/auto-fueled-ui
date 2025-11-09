import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { TyreType } from '../../helpers/tyre-type';

@Component({
	selector: 'app-tyre-icon',
	templateUrl: './tyre-icon.component.html',
	styleUrls: ['./tyre-icon.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [NgOptimizedImage],
})
export class TyreIconComponent {
	readonly type = input.required<TyreType>();
	protected readonly TyreType = TyreType;
	readonly imgName = computed(() => {
		switch (this.type()) {
			case TyreType.SUMMER:
				return 'assets/icons/summer.png';
			case TyreType.WINTER:
				return 'assets/icons/winter.png';
			case TyreType.ALL_SEASON:
				return 'assets/icons/all-year.png';
			case TyreType.OTHER:
				return 'assets/icons/tyre.png';
		}
	});
}
