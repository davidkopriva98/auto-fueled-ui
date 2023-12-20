import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';

@Injectable({
	providedIn: 'root',
})
export class DeviceSizeService {
	isMediumScreen: WritableSignal<boolean> = signal(false);
	isSmallScreen: WritableSignal<boolean> = signal(true);
	private breakpointObserver = inject(BreakpointObserver);

	constructor() {
		this.breakpointObserver
			.observe('(max-width: 959.98px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this.isSmallScreen.set(result.matches));
		this.breakpointObserver
			.observe('(min-width: 960px) and (max-width: 1279.98px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this.isMediumScreen.set(result.matches));
	}
}
