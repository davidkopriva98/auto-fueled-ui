import { effect, EventEmitter, inject, input, signal } from '@angular/core';
import { RouteCacheService } from '../services/route-cache.service';
import { DeviceSizeService } from '../services/device-size.service';

export class SidenavCachedClass {
	openBottomNavigation = new EventEmitter<unknown>();
	protected pageTitle = input<string>('unknown');
	protected openedSidenav = signal(false);
	protected deviceSize = inject(DeviceSizeService);
	protected internalScrollPosition: number = 0;

	private lockLoadFromCache = false;
	private routeCache = inject(RouteCacheService);

	constructor() {
		effect(
			() => {
				this.openedSidenav.set(!this.deviceSize.isMediumScreen() && !this.deviceSize.isSmallScreen());
			},
			{ allowSignalWrites: true },
		);

		this.routeCache.attached.subscribe((values) => {
			if (values === this.pageTitle() && !this.lockLoadFromCache) {
				this.lockLoadFromCache = true;
				const oldOpenedSidenav = this.openedSidenav();
				this.openedSidenav.set(!this.openedSidenav());
				setTimeout(() => {
					this.openedSidenav.set(oldOpenedSidenav);
					this.scrollTop(this.internalScrollPosition);
					this.lockLoadFromCache = false;
				});
			}
		});
	}

	protected scrollTop(scrollTo: number | undefined): void {}
}
