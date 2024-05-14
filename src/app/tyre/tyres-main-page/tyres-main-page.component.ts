import { ChangeDetectionStrategy, Component, inject, Input, OnInit } from '@angular/core';
import { DrawerLinks } from '../../helpers/drawer-links';
import { VehicleRestApiService } from '../../vehicle/services/vehicle-rest-api.service';
import { NavigationStart, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Vehicle } from '../../entities/vehicle';
import { View } from '../helpers/view';
import { filter } from 'rxjs';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { NgFor, NgIf } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DeviceSizeService } from '../../services/device-size.service';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';

@Component({
	selector: 'app-tyres-main-page',
	templateUrl: './tyres-main-page.component.html',
	styleUrls: ['./tyres-main-page.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		NavBarComponent,
		MatSidenavModule,
		NgIf,
		NgFor,
		MatMenuModule,
		RouterLink,
		MatIconModule,
		MatDividerModule,
		MatTabsModule,
		RouterOutlet,
		MatSnackBarModule,
		MatBottomSheetModule,
		BottomAllAppsButtonComponent,
		AllAppsComponent,
	],
})
export class TyresMainPageComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;
	protected vehicle?: Vehicle;
	protected active?: View;
	protected readonly DrawerLinks = DrawerLinks;
	protected readonly View = View;
	protected deviceSize = inject(DeviceSizeService);
	private router = inject(Router);
	private vehicleApi = inject(VehicleRestApiService);

	constructor() {
		this.router.events
			.pipe(
				takeUntilDestroyed(),
				filter((event) => event instanceof NavigationStart),
			)
			.subscribe((event) => {
				const navigationStarted: NavigationStart = event as NavigationStart;

				if (navigationStarted.url.includes('changes')) {
					this.active = View.CHANGES;
				} else {
					this.active = View.TYRES;
				}
			});
	}

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;

		this.vehicleApi.getVehicle(this.vehicleId).subscribe({
			next: (response) => {
				this.vehicle = response;
			},
		});

		this.active = this.router.url.includes('changes') ? View.CHANGES : View.TYRES;
	}
}
