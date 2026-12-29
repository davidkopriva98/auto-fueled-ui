import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatLineModule } from '@angular/material/core';
import { MatIcon } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';

import { ReceiptService } from '../../services/receipt.service';

@Component({
	selector: 'app-add-stop-consumption-bottom-sheet',
	templateUrl: './add-stop-consumption-bottom-sheet.component.html',
	styleUrls: ['./add-stop-consumption-bottom-sheet.component.scss'],
	imports: [MatListModule, MatLineModule, RouterLink, MatIcon, MatProgressSpinner],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddStopConsumptionBottomSheetComponent {
	public bottomSheetRef = inject<MatBottomSheetRef<AddStopConsumptionBottomSheetComponent>>(MatBottomSheetRef);
	public data = inject<{ id: number }>(MAT_BOTTOM_SHEET_DATA);
	readonly view = signal<'main' | 'trip' | 'scan'>('main');
	readonly scanningTarget = signal<'full' | 'partial' | null>(null);
	readonly scanning = computed(() => this.scanningTarget() !== null);
	readonly receiptInput = viewChild<ElementRef<HTMLInputElement>>('receiptInput');

	private pendingScanTarget: 'full' | 'partial' = 'full';
	private readonly router = inject(Router);
	private readonly receiptService = inject(ReceiptService);
	private readonly snackBar = inject(MatSnackBar);

	triggerReceiptScan(target: 'full' | 'partial'): void {
		if (!this.scanning()) {
			this.pendingScanTarget = target;
			this.receiptInput()?.nativeElement.click();
		}
	}

	onReceiptSelected(event: Event): void {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = '';
		if (!file) {
			return;
		}

		const target = this.pendingScanTarget;
		this.scanningTarget.set(target);
		this.bottomSheetRef.disableClose = true;

		this.receiptService.parseReceipt(file).subscribe({
			next: (response) => {
				this.scanningTarget.set(null);
				this.bottomSheetRef.disableClose = false;
				this.bottomSheetRef.dismiss();
				void this.router.navigate(['vehicle', this.data.id, 'add', 'fuel', target], {
					state: { receiptDraft: response },
				});
			},
			error: (err: HttpErrorResponse) => {
				this.scanningTarget.set(null);
				this.bottomSheetRef.disableClose = false;
				const message =
					err.status === 503
						? 'Skeniranje računov trenutno ni na voljo.'
						: err.status === 400
							? 'Izbrana datoteka ni veljavna slika.'
							: 'Napaka pri branju računa. Poskusite znova.';
				this.snackBar.open(message, 'OK');
			},
		});
	}
}
