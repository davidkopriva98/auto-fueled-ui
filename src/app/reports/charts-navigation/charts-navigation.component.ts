import { Component, OnInit } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ComponentsModule } from '../../components/components.module';
import { DrawerLinks } from '../../helpers/drawer-links';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { DrawerLink } from '../../entities/drawer-link';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatTabsModule } from '@angular/material/tabs';
import { Chart } from 'chart.js';
import zoomPlugin from 'chartjs-plugin-zoom';
import gradient from 'chartjs-plugin-gradient';
import { ChartTypePipe } from '../pipes/chart-type.pipe';

@Component({
	selector: 'app-charts-navigation',
	standalone: true,
	imports: [
		CommonModule,
		ComponentsModule,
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
	],
	templateUrl: './charts-navigation.component.html',
	styleUrls: ['./charts-navigation.component.scss'],
})
export class ChartsNavigationComponent implements OnInit {
	isSmallScreen = true;
	links: DrawerLink[] = [];
	activeLink = 'consumption';
	charts: string[] = ['consumption', 'price-per-litre'];

	protected readonly DrawerLinks = DrawerLinks;
	protected vehicleId?: number;

	constructor(private route: ActivatedRoute, private breakpointObserver: BreakpointObserver) {}

	ngOnInit(): void {
		Chart.register([zoomPlugin, gradient]);

		this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;

		this.links = DrawerLinks.forCharts(this.vehicleId);

		this.isSmallScreen = this.breakpointObserver.isMatched('(max-width: 959px)');

		this.route.url.subscribe((urls) => {
			this.activeLink = this.route.children[0].snapshot.url[0].toString();
		});
	}
}
