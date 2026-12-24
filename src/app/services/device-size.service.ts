import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { computed, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

@Injectable({
	providedIn: 'root',
})
export class DeviceSizeService {
	readonly dialogMaxWidth = computed(() => (this.isHandset() ? '100vw' : '80vw'));
	private breakpointObserver = inject(BreakpointObserver);
	readonly isHandset = toSignal(
		this.breakpointObserver.observe(Breakpoints.HandsetPortrait).pipe(
			takeUntilDestroyed(),
			map((result) => result.matches),
			shareReplay(),
		),
	);
	readonly isTablet = toSignal(
		this.breakpointObserver.observe(Breakpoints.Tablet).pipe(
			takeUntilDestroyed(),
			map((result) => result.matches),
			shareReplay(),
		),
	);

	readonly isMaxMedium = toSignal(
		this.breakpointObserver.observe([Breakpoints.XSmall, Breakpoints.Small, Breakpoints.Medium]).pipe(
			takeUntilDestroyed(),
			map((result) => result.matches),
			shareReplay(),
		),
	);
}
