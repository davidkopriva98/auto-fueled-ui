import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	Signal,
	signal,
	WritableSignal,
} from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Location } from '@angular/common';
import { NavigationStatusService } from '../../services/navigation-status.service';
import { EditPartConsumptionBottomSheetComponent } from '../../fuel/components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AuthButtonComponent } from '../auth-button/auth-button.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MtxPopoverModule } from '@ng-matero/extensions/popover';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DeviceSizeService } from '../../services/device-size.service';
import { VehicleIdName } from '../../helpers/vehicle-id-name';
import { isChristmasTime } from '../../helpers/christmas-time';
import { RouterLink } from '@angular/router';
import { NavBarPropertiesService } from '../../services/nav-bar-properties.service';
import { TripsPopoverComponent } from '../../trips/components/trips-popover/trips-popover.component';

@Component({
    selector: 'app-nav-bar',
    templateUrl: './nav-bar.component.html',
    styleUrls: ['./nav-bar.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        AuthButtonComponent,
        MatProgressBarModule,
        MtxPopoverModule,
        TripsPopoverComponent,
        RouterLink,
    ]
})
export class NavBarComponent {
	showLoading: WritableSignal<boolean> = signal(false);
	protected navBar = inject(NavBarPropertiesService);
	protected deviceSize = inject(DeviceSizeService);
	protected showMenuButton: Signal<boolean>;
	protected readonly isChristmasTime = isChristmasTime;
	private bottomSheet = inject(MatBottomSheet);
	private location = inject(Location);
	private navigationStatus = inject(NavigationStatusService);

	constructor() {
		this.navigationStatus.loading.pipe(takeUntilDestroyed()).subscribe((value) => {
			this.showLoading.set(value);
		});

		this.showMenuButton = computed(() => {
			return this.navBar.drawer() !== undefined && this.deviceSize.isMediumScreen();
		});

		effect(
			() => {
				if (
					this.navBar.vehicleId() !== undefined &&
					this.navBar.title() === undefined &&
					VehicleIdName.get(this.navBar.vehicleId()!) !== undefined
				) {
					this.navBar.title.set(VehicleIdName.get(this.navBar.vehicleId()!));
				}
			},
			{ allowSignalWrites: true },
		);
	}

	goBack(): void {
		this.location.back();
	}

	openConsumptionEditBottomSheet(): void {
		this.bottomSheet.open(EditPartConsumptionBottomSheetComponent, {
			data: { consumptionId: this.navBar.consumptionId(), vehicleId: this.navBar.vehicleId() },
		});
	}
}
