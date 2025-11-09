import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, numberAttribute } from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { Chart } from 'chart.js';
import gradient from 'chartjs-plugin-gradient';
import zoomPlugin from 'chartjs-plugin-zoom';

import { BaseComponent } from '../../helpers/base-component';
import { AfGridComponent } from '../../shared/components/af-grid/af-grid.component';
import { ChartTypePipe } from '../pipes/chart-type.pipe';

@Component({
	selector: 'app-charts-navigation',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		CommonModule,
		MatButtonModule,
		MatDividerModule,
		MatIconModule,
		MatMenuModule,
		MatSidenavModule,
		MtxLoaderModule,
		MatTabsModule,
		ChartTypePipe,
		MatBottomSheetModule,
		AfGridComponent,
		RouterOutlet,
		RouterLink,
	],
	templateUrl: './charts-navigation.component.html',
	styleUrls: ['./charts-navigation.component.scss'],
	host: { class: 'selected-vehicle-page selected-vehicle-page--flex' },
})
export class ChartsNavigationComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	activeLink = 'consumption';

	constructor() {
		super();
		Chart.register([zoomPlugin, gradient]);
	}
}
