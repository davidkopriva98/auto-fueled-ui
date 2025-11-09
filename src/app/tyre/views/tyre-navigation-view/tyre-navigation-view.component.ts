import { ChangeDetectionStrategy, Component, input, numberAttribute } from '@angular/core';
import { MatTabLink, MatTabNav, MatTabNavPanel } from '@angular/material/tabs';
import { RouterLink, RouterOutlet } from '@angular/router';

import { BaseComponent } from '../../../helpers/base-component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';

@Component({
	selector: 'app-tyre-navigation-view',
	imports: [AfGridComponent, MatTabLink, MatTabNav, MatTabNavPanel, RouterLink, RouterOutlet],
	templateUrl: './tyre-navigation-view.component.html',
	styleUrl: './tyre-navigation-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'selected-vehicle-page selected-vehicle-page--flex' },
})
export class TyreNavigationViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
	activeLink = 'changes';

	constructor() {
		super();
	}
}
