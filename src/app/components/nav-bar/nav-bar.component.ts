import { Component, Input } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { VehicleBottomSheetComponent } from '../vehicle-bottom-sheet/vehicle-bottom-sheet.component';

@Component({
	selector: 'app-nav-bar',
	templateUrl: './nav-bar.component.html',
	styleUrls: ['./nav-bar.component.scss'],
})
export class NavBarComponent {
	@Input() title?: string;
	@Input() showHome = false;
	@Input() showBack = false;
	@Input() showVehicleOptions = false;
	@Input() vehicleId?: number;

	constructor(private _bottomSheet: MatBottomSheet) {}

	openBottomSheet(): void {
		this._bottomSheet.open(VehicleBottomSheetComponent, { data: { id: this.vehicleId } });
	}
}
