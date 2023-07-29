import { Component } from '@angular/core';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { DefaultSortService } from '../../services/default-sort.service';
import { CookieManagerService } from '../../services/cookie-manager.service';
import { MatLineModule } from '@angular/material/core';
import { MatListModule } from '@angular/material/list';

@Component({
    selector: 'app-manage-default-sort-bottom-sheet',
    templateUrl: './manage-default-sort-bottom-sheet.component.html',
    styleUrls: ['./manage-default-sort-bottom-sheet.component.scss'],
    standalone: true,
    imports: [MatListModule, MatLineModule],
})
export class ManageDefaultSortBottomSheetComponent {
	constructor(
		private _bottomSheetRef: MatBottomSheetRef<ManageDefaultSortBottomSheetComponent>,
		public defaultSort: DefaultSortService,
		private cookie: CookieManagerService
	) {}

	clickButton(event: MouseEvent): void {
		this._bottomSheetRef.dismiss();
		event.preventDefault();
	}

	changeDefaultSort(direction: string, event: MouseEvent): void {
		this.clickButton(event);
		this.cookie.sortConsumptionAscending = direction === 'ASCENDING';
	}
}
