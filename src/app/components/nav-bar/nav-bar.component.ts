import { Component, Input } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { ManageVehicleBottomSheetComponent } from '../manage-vehicle-bottom-sheet/manage-vehicle-bottom-sheet.component';
import { Location } from '@angular/common';
import { MatDrawer } from '@angular/material/sidenav';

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
	@Input() showApplicationName = false;
	@Input() vehicleId?: number;
	@Input() consumptionId?: number;
	@Input() drawer?: MatDrawer;

	constructor(private bottomSheet: MatBottomSheet, private location: Location) {}

	goBack(): void {
		this.location.back();
	}

	openBottomSheet(): void {
		this.bottomSheet.open(ManageVehicleBottomSheetComponent, { data: { id: this.vehicleId } });
	}
}
