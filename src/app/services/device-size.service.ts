import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { shareReplay } from 'rxjs/operators';

@Injectable({
	providedIn: 'root',
})
export class DeviceSizeService {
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
}
