import {
	ChangeDetectionStrategy,
	Component,
	EventEmitter,
	inject,
	input,
	Input,
	signal,
	WritableSignal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AllAppsBottomSheetComponent } from '../all-apps-bottom-sheet/all-apps-bottom-sheet.component';

@Component({
	selector: 'app-bottom-all-apps-button',
	standalone: true,
	imports: [CommonModule, MatButtonModule, MatIconModule],
	templateUrl: './bottom-all-apps-button.component.html',
	styleUrls: ['./bottom-all-apps-button.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomAllAppsButtonComponent {
	openBottomSheet = input<EventEmitter<unknown>>(new EventEmitter<unknown>());
	@Input({ required: true }) currentPage!: string;
	@Input({ required: true }) vehicleId!: number;
	@Input() forceHide = signal(false);
	protected isSmallScreen: WritableSignal<boolean> = signal(true);

	private breakpointObserver = inject(BreakpointObserver);
	private bottomSheet = inject(MatBottomSheet);

	constructor() {
		this.openBottomSheet()
			.pipe(takeUntilDestroyed())
			.subscribe((_) => {
				if (this.isSmallScreen()) {
					this.openAllApps();
				}
			});

		this.breakpointObserver
			.observe('(max-width: 959px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this.isSmallScreen.set(result.matches));
	}

	openAllApps(): void {
		this.bottomSheet.open(AllAppsBottomSheetComponent, {
			restoreFocus: false,
			disableClose: false,
			panelClass: 'curved-sheet',
			data: { mode: this.currentPage, vehicleId: this.vehicleId },
		});
	}
}
