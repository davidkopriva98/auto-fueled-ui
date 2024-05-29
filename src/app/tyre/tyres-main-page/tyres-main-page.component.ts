import { ChangeDetectionStrategy, Component, effect, inject, input, OnInit } from '@angular/core';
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
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';
import { SidenavCachedClass } from '../../helpers/sidenav-cached.class';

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
export class TyresMainPageComponent extends SidenavCachedClass implements OnInit {
	protected vehicleId = input.required({ transform: (value: string) => Number.parseInt(value) });

	protected vehicle?: Vehicle;
	protected active?: View;
	protected readonly View = View;
	private router = inject(Router);
	private vehicleApi = inject(VehicleRestApiService);

	constructor() {
		super();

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

		effect(() => {
			this.vehicleApi.getVehicle(this.vehicleId()).subscribe({
				next: (response) => {
					this.vehicle = response;
				},
			});
		});
	}

	ngOnInit(): void {
		this.active = this.router.url.includes('changes') ? View.CHANGES : View.TYRES;
	}
}
