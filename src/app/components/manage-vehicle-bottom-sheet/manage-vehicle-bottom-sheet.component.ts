import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { ActivatedRoute } from '@angular/router';
import { DefaultSortService } from '../../services/default-sort.service';
import { CookieManagerService } from '../../services/cookie-manager.service';

@Component({
	selector: 'app-manage-vehicle-bottom-sheet',
	templateUrl: './manage-vehicle-bottom-sheet.component.html',
	styleUrls: ['./manage-vehicle-bottom-sheet.component.scss'],
})
export class ManageVehicleBottomSheetComponent {
	constructor(
		private route: ActivatedRoute,
		private _bottomSheetRef: MatBottomSheetRef<ManageVehicleBottomSheetComponent>,
		@Inject(MAT_BOTTOM_SHEET_DATA) public data: { id: number },
		public defaultSort: DefaultSortService,
		private cookie: CookieManagerService
	) {}

	clickButton(event: MouseEvent): void {
		this._bottomSheetRef.dismiss();
		event.preventDefault();
	}

	changeDefaultSort(event: MouseEvent): void {
		this.cookie.sortConsumptionAscending = this.defaultSort.defaultSort.getValue() !== 'ASCENDING';
		this.clickButton(event);
	}

	deleteVehicle(event: MouseEvent): void {
		this.clickButton(event);
		//todo show dialog yes no
	}
}
