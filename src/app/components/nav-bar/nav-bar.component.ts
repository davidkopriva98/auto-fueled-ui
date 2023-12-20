import {
	ChangeDetectionStrategy,
	Component,
	computed,
	EventEmitter,
	inject,
	Input,
	OnInit,
	Output,
	Signal,
	signal,
	WritableSignal,
} from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Location, NgIf } from '@angular/common';
import { MatDrawer } from '@angular/material/sidenav';
import { NavigationStatusService } from '../../services/navigation-status.service';
import { EditPartConsumptionBottomSheetComponent } from '../../fuel/components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AuthButtonComponent } from '../auth-button/auth-button.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MtxPopoverModule } from '@ng-matero/extensions/popover';
import { TripsPopoverComponent } from '../../trip/components/trips-popover/trips-popover.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DeviceSizeService } from '../../services/device-size.service';
import { VehicleIdName } from '../../helpers/vehicle-id-name';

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
export class NavBarComponent implements OnInit {
	@Input() subtitle?: string;
	@Input() title?: string;
	@Input() showBack = false;
	@Input() showApplicationName = false;
	@Input() vehicleId?: number;
	@Input() consumptionId?: number;
	@Input() drawer?: MatDrawer;
	@Input() showSaveButton = false;
	@Input() disableSaveButton = false;
	@Input() showTripButton = false;
	@Output() onSave = new EventEmitter<unknown>();

	showLoading: WritableSignal<boolean> = signal(false);
	protected deviceSize = inject(DeviceSizeService);
	protected showMenuBurger: Signal<boolean>;
	private bottomSheet = inject(MatBottomSheet);
	private location = inject(Location);
	private navigationStatus = inject(NavigationStatusService);

	constructor() {
		this.navigationStatus.loading.pipe(takeUntilDestroyed()).subscribe((value) => {
			this.showLoading.set(value);
		});

		this.showMenuBurger = computed(() => {
			return this.drawer != undefined && this.deviceSize.isMediumScreen();
		});
	}

	ngOnInit(): void {
		if (this.vehicleId != undefined && this.title == undefined && VehicleIdName.get(this.vehicleId) != undefined) {
			this.title = VehicleIdName.get(this.vehicleId);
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
