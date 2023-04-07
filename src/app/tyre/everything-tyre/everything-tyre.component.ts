import { Component, OnDestroy, OnInit } from '@angular/core';
import { DrawerLinks } from '../../helpers/drawer-links';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { Vehicle } from '../../entities/vehicle';
import { DrawerLink } from '../../entities/drawer-link';
import { View } from '../helpers/view';
import { filter, Subscription } from 'rxjs';

@Component({
	selector: 'app-everything-tyre',
	templateUrl: './everything-tyre.component.html',
	styleUrls: ['./everything-tyre.component.scss'],
})
export class EverythingTyreComponent implements OnInit, OnDestroy {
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

		//TODO update with correct ones
		this.links = DrawerLinks.forAllConsumption(this.vehicleId);
	}

	ngOnDestroy(): void {
		if (this.subscription) {
			this.subscription.unsubscribe();
			this.subscription = undefined;
		}
	}
}
