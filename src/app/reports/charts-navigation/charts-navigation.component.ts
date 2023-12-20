import { ChangeDetectionStrategy, Component, inject, Input, OnInit } from '@angular/core';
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
import { DeviceSizeService } from '../../services/device-size.service';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';

@Component({
	selector: 'app-charts-navigation',
	standalone: true,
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
	styleUrls: ['./charts-navigation.component.scss'],
})
export class ChartsNavigationComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;
	activeLink = 'consumption';

	protected deviceSize = inject(DeviceSizeService);

	ngOnInit(): void {
		Chart.register([zoomPlugin, gradient]);

		this.vehicleId = +this.vehicleId;
	}
}
