import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

@Injectable({
	providedIn: 'root',
})
export class DeviceSizeService {
	isMediumScreen: WritableSignal<boolean> = signal(false);
	isSmallScreen: WritableSignal<boolean> = signal(true);
	private breakpointObserver = inject(BreakpointObserver);

	readonly isHandset = toSignal(
		this.breakpointObserver.observe(Breakpoints.Handset).pipe(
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

	constructor() {
		/*this.breakpointObserver
			.observe('(max-width: 959.98px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this.isSmallScreen.set(result.matches));
		this.breakpointObserver
			.observe('(min-width: 960px) and (max-width: 1279.98px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this.isMediumScreen.set(result.matches));*/
	}
}
