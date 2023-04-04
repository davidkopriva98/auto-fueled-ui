import { Component, Input, OnDestroy } from '@angular/core';
import { Stop } from '../../../entities/stop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Subject, takeUntil } from 'rxjs';

@Component({
	selector: 'app-stop-inset',
	templateUrl: './stop-inset.component.html',
	styleUrls: ['./stop-inset.component.scss'],
})
export class StopInsetComponent implements OnDestroy {
	@Input() stop?: Stop;
	@Input() detailView = false;

	padding = '0.5rem';

	private destroyed = new Subject<void>();
	constructor(private breakpointObserver: BreakpointObserver) {
		breakpointObserver
			.observe([Breakpoints.XSmall, Breakpoints.Small])
			.pipe(takeUntil(this.destroyed))
			.subscribe((result) => {
				if (result.matches) {
					this.padding = '0.5rem';
				}
			});
		breakpointObserver
			.observe([Breakpoints.Medium, Breakpoints.Large, Breakpoints.XLarge])
			.pipe(takeUntil(this.destroyed))
			.subscribe((result) => {
				if (result.matches) {
					this.padding = '1.0rem';
				}
			});
	}

	ngOnDestroy() {
		this.destroyed.next();
		this.destroyed.complete();
	}
}
