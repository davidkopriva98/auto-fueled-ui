import { Component, Input, OnDestroy } from '@angular/core';
import { Stop } from '../../../entities/stop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Subject, takeUntil } from 'rxjs';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { NgClass, NgIf, UpperCasePipe, DecimalPipe } from '@angular/common';

@Component({
    selector: 'app-stop-inset',
    templateUrl: './stop-inset.component.html',
    styleUrls: ['./stop-inset.component.scss'],
    standalone: true,
    imports: [
        NgClass,
        NgIf,
        MatIconModule,
        MatDividerModule,
        MatFormFieldModule,
        UpperCasePipe,
        DecimalPipe,
        DateFnsPipe,
    ],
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
