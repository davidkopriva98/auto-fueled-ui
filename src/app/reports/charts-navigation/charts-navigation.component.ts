import { ChangeDetectionStrategy, Component, effect, input, numberAttribute } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { Chart } from 'chart.js';
import zoomPlugin from 'chartjs-plugin-zoom';
import gradient from 'chartjs-plugin-gradient';
import { ChartTypePipe } from '../pipes/chart-type.pipe';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';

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
        NgOptimizedImage,
        RouterLink,
        MatTabsModule,
        RouterOutlet,
        ChartTypePipe,
        NavBarComponent,
        MatBottomSheetModule,
        BottomAllAppsButtonComponent,
        AllAppsComponent,
    ],
    templateUrl: './charts-navigation.component.html',
    styleUrls: ['./charts-navigation.component.scss']
})
export class ChartsNavigationComponent extends BaseComponent {
	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	activeLink = 'consumption';

	constructor() {
		super();
		Chart.register([zoomPlugin, gradient]);

		effect(
			() => {
				this.pageProperties.set({
					vehicleId: this.vehicleId(),
					pageMode: PageMode.CHARTS,
					mode: 'vehicle-details',
					forceHide: false,
					title: this.title(),
				});
			},
			{ allowSignalWrites: true },
		);
	}
}
