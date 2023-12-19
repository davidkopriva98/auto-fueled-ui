import { ChangeDetectionStrategy, Component, inject, Input, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { AllAppsComponent } from '../all-apps/all-apps.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
	selector: 'app-bottom-all-apps-button',
	standalone: true,
	imports: [CommonModule, MatButtonModule, MatIconModule],
	templateUrl: './bottom-all-apps-button.component.html',
	styleUrls: ['./bottom-all-apps-button.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomAllAppsButtonComponent {
	@Input({ required: true }) currentPage!: string;
	@Input({ required: true }) vehicleId!: number;
	@Input() forceHide = signal(false);
	protected isSmallScreen: WritableSignal<boolean> = signal(true);

	private breakpointObserver = inject(BreakpointObserver);
	private bottomSheet = inject(MatBottomSheet);

	constructor() {
		this.breakpointObserver
			.observe('(max-width: 959px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this.isSmallScreen.set(result.matches));
	}

	openAllApps(): void {
		this.bottomSheet.open(AllAppsComponent, {
			restoreFocus: false,
			disableClose: false,
			panelClass: 'curved-sheet',
			data: { mode: this.currentPage, vehicleId: this.vehicleId },
		});
	}
}
