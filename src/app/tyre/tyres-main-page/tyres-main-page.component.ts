import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { DrawerLinks } from '../../helpers/drawer-links';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { ActivatedRoute, NavigationStart, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Vehicle } from '../../entities/vehicle';
import { DrawerLink } from '../../entities/drawer-link';
import { View } from '../helpers/view';
import { filter, Subscription } from 'rxjs';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { NgFor, NgIf } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatSnackBarModule } from '@angular/material/snack-bar';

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
	],
})
export class TyresMainPageComponent implements OnInit, OnDestroy {
	vehicle?: Vehicle;
	links: DrawerLink[] = [];
	active?: View;
	protected readonly DrawerLinks = DrawerLinks;
	protected readonly View = View;
	private vehicleId?: number;
	private subscription?: Subscription;

	constructor(private vehicleApi: VehicleRestApiService, private route: ActivatedRoute, private router: Router) {}

	ngOnInit(): void {
		this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;

		this.vehicleApi.getVehicle(this.vehicleId).subscribe({
			next: (response) => {
				this.vehicle = response;
			},
		});

		this.active = this.router.url.includes('changes') ? View.CHANGES : View.TYRES;
		this.subscription = this.router.events
			.pipe(filter((event) => event instanceof NavigationStart))
			.subscribe((event) => {
				const navigationStarted: NavigationStart = event as NavigationStart;

				if (navigationStarted.url.includes('changes')) {
					this.active = View.CHANGES;
				} else {
					this.active = View.TYRES;
				}
			});

		this.links = DrawerLinks.forEverythingTyre(this.vehicleId);
	}

	ngOnDestroy(): void {
		if (this.subscription) {
			this.subscription.unsubscribe();
			this.subscription = undefined;
		}
	}
}
