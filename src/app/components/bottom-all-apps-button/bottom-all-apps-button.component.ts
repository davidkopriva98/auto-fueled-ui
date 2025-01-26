import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	effect,
	EventEmitter,
	inject,
	input,
	numberAttribute,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AllAppsBottomSheetComponent } from '../all-apps-bottom-sheet/all-apps-bottom-sheet.component';
import { DeviceSizeService } from '../../services/device-size.service';

@Component({
	selector: 'app-bottom-all-apps-button',
	imports: [CommonModule, MatButtonModule, MatIconModule],
	templateUrl: './bottom-all-apps-button.component.html',
	styleUrls: ['./bottom-all-apps-button.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomAllAppsButtonComponent {
	openBottomSheet = input(new EventEmitter<unknown>());
	currentPage = input.required<string>();
	vehicleId = input.required({ transform: (v) => numberAttribute(v) });
	forceHide = input(false);

	protected deviceSize = inject(DeviceSizeService);
	private bottomSheet = inject(MatBottomSheet);
	private destroy = inject(DestroyRef);

	constructor() {
		effect(() => {
			this.openBottomSheet()
				.pipe(takeUntilDestroyed(this.destroy))
				.subscribe(() => {
					if (this.deviceSize.isSmallScreen()) {
						this.openAllApps();
					}
				});
		});
	}

	openAllApps(): void {
		this.bottomSheet.open(AllAppsBottomSheetComponent, {
			restoreFocus: false,
			disableClose: false,
			panelClass: 'curved-sheet',
			data: { mode: this.currentPage(), vehicleId: this.vehicleId() },
		});
	}
}
