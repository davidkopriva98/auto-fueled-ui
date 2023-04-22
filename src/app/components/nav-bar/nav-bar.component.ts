import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { ManageDefaultSortBottomSheetComponent } from '../manage-default-sort-bottom-sheet/manage-default-sort-bottom-sheet.component';
import { Location } from '@angular/common';
import { MatDrawer } from '@angular/material/sidenav';
import { NavigationStatusService } from '../../services/navigation-status.service';
import { Subscription } from 'rxjs';
import { EditPartConsumptionBottomSheetComponent } from '../../fuel/components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';

@Component({
	selector: 'app-nav-bar',
	templateUrl: './nav-bar.component.html',
	styleUrls: ['./nav-bar.component.scss'],
})
export class NavBarComponent implements OnInit, OnDestroy {
	@Input() title?: string;
	@Input() showBack = false;
	@Input() showSortOption = false;
	@Input() showApplicationName = false;
	@Input() vehicleId?: number;
	@Input() consumptionId?: number;
	@Input() drawer?: MatDrawer;

	showLoading = false;
	private navigationSubscription?: Subscription;

	constructor(
		private bottomSheet: MatBottomSheet,
		private location: Location,
		private navigationStatus: NavigationStatusService
	) {}

	ngOnInit(): void {
		this.navigationSubscription = this.navigationStatus.loading.subscribe((value) => {
			this.showLoading = value;
		});
	}

	ngOnDestroy(): void {
		if (this.navigationSubscription) {
			this.navigationSubscription.unsubscribe();
			this.navigationSubscription = undefined;
		}
	}

	goBack(): void {
		this.location.back();
	}

	openSortBottomSheet(): void {
		this.bottomSheet.open(ManageDefaultSortBottomSheetComponent);
	}

	openConsumptionEditBottomSheet(): void {
		this.bottomSheet.open(EditPartConsumptionBottomSheetComponent, {
			data: { consumptionId: this.consumptionId, vehicleId: this.vehicleId },
		});
	}
}
