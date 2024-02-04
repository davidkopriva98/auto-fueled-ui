import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatLineModule } from '@angular/material/core';
import { TapLocation } from '../../enums/tap-location';
import { NgOptimizedImage } from '@angular/common';

@Component({
	selector: 'app-routing-point-bottom-sheet',
	standalone: true,
	imports: [MatListModule, MatLineModule, NgOptimizedImage],
	templateUrl: './routing-point-bottom-sheet.component.html',
	styleUrl: './routing-point-bottom-sheet.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoutingPointBottomSheetComponent {
	protected bottomSheetRef = inject<MatBottomSheetRef<RoutingPointBottomSheetComponent>>(
		MatBottomSheetRef<RoutingPointBottomSheetComponent>,
	);
	protected data: { lat: number; lon: number } = inject<{ lat: number; lon: number }>(MAT_BOTTOM_SHEET_DATA);
	protected readonly TapLocation = TapLocation;

	protected selectAsLocation(type: TapLocation): void {
		let confirm: { start: boolean; finish: boolean } = {
			finish: type === TapLocation.FINISH,
			start: type === TapLocation.START,
		};
		this.bottomSheetRef.dismiss(confirm);
	}
}
