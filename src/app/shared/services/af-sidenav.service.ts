import { computed, inject, Injectable, signal } from '@angular/core';

import { DeviceSizeService } from '../../services/device-size.service';

@Injectable({
	providedIn: 'root',
})
export class AfSidenavService {
	readonly isClose = computed(() => !this.isOpen());
	private readonly deviceSize = inject(DeviceSizeService);
	readonly isOpen = signal(!this.deviceSize.isMaxMedium());

	open(): void {
		this.isOpen.set(true);
	}

	close(): void {
		this.isOpen.set(false);
	}

	toggle(): void {
		this.isOpen.update((open) => !open);
	}
}
