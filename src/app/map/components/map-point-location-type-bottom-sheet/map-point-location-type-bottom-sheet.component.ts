import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatListItem, MatListItemTitle, MatNavList } from '@angular/material/list';

@Component({
	selector: 'app-map-point-location-type-bottom-sheet',
	imports: [MatNavList, MatListItem, MatListItemTitle],
	templateUrl: './map-point-location-type-bottom-sheet.component.html',
	styleUrl: './map-point-location-type-bottom-sheet.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapPointLocationTypeBottomSheetComponent {
	public bottomSheetRef = inject<MatBottomSheetRef<MapPointLocationTypeBottomSheetComponent>>(MatBottomSheetRef);
}
