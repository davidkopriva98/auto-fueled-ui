import {
	ChangeDetectionStrategy,
	Component,
	EventEmitter,
	Input,
	OnDestroy,
	OnInit,
	Output,
	signal,
	WritableSignal,
} from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Location, NgIf } from '@angular/common';
import { MatDrawer } from '@angular/material/sidenav';
import { NavigationStatusService } from '../../services/navigation-status.service';
import { Subscription } from 'rxjs';
import { EditPartConsumptionBottomSheetComponent } from '../../fuel/components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AuthButtonComponent } from '../auth-button/auth-button.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MtxPopoverModule } from '@ng-matero/extensions/popover';
import { TripsPopoverComponent } from '../../trip/components/trips-popover/trips-popover.component';

@Component({
	selector: 'app-nav-bar',
	templateUrl: './nav-bar.component.html',
	styleUrls: ['./nav-bar.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MatToolbarModule,
		NgIf,
		MatButtonModule,
		MatIconModule,
		AuthButtonComponent,
		MatProgressBarModule,
		MtxPopoverModule,
		TripsPopoverComponent,
	],
})
export class NavBarComponent implements OnInit, OnDestroy {
	@Input() title?: string;
	@Input() showBack = false;
	@Input() showApplicationName = false;
	@Input() hideAuthButtons = false;
	@Input() vehicleId?: number;
	@Input() consumptionId?: number;
	@Input() drawer?: MatDrawer;
	@Input() showSaveButton = false;
	@Input() disableSaveButton = false;
	@Input() showTripButton = false;
	@Output() onSave = new EventEmitter<unknown>();

	showLoading: WritableSignal<boolean> = signal(false);
	private navigationSubscription?: Subscription;

	constructor(
		private bottomSheet: MatBottomSheet,
		private location: Location,
		private navigationStatus: NavigationStatusService
	) {}

	ngOnInit(): void {
		this.navigationSubscription = this.navigationStatus.loading.subscribe((value) => {
			this.showLoading.set(value);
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

	openConsumptionEditBottomSheet(): void {
		this.bottomSheet.open(EditPartConsumptionBottomSheetComponent, {
			data: { consumptionId: this.consumptionId, vehicleId: this.vehicleId },
		});
	}
}
