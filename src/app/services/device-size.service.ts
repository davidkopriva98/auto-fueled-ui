import { computed, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';

@Injectable({
	providedIn: 'root',
})
export class DeviceSizeService {
	private breakpointObserver = inject(BreakpointObserver);

	constructor() {
		this.breakpointObserver
			.observe('(max-width: 959px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this._isSmallScreen.set(result.matches));
	}

	private _isSmallScreen: WritableSignal<boolean> = signal(true);

	get isSmallScreen(): Signal<boolean> {
		return computed(() => this._isSmallScreen());
	}
}
