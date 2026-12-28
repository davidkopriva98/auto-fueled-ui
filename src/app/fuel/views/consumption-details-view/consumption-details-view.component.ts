import { DecimalPipe } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	input,
	numberAttribute,
	signal,
} from '@angular/core';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatAnchor, MatButton, MatIconButton } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

import { fadeSlideInOut } from '../../../animations/animations';
import { AlertComponent } from '../../../components/alert/alert.component';
import { Consumption } from '../../../entities/consumption';
import { Severity } from '../../../entities/severity';
import { BaseComponent } from '../../../helpers/base-component';
import { OpenLayersMapComponent } from '../../../map/components/open-layers-map/open-layers-map.component';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { EditPartConsumptionBottomSheetComponent } from '../../components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';
import { InputDrivingModeComponent } from '../../components/input-driving-mode/input-driving-mode.component';
import { LocationsComponent } from '../../components/locations/locations.component';
import { StopInsetComponent } from '../../components/stop-inset/stop-inset.component';
import { ConsumptionIconColour } from '../../helpers/consumption-icon-colour';
import { CommunicatorService } from '../../services/communicator.service';

@Component({
	selector: 'app-consumption-details-view',
	templateUrl: './consumption-details-view.component.html',
	styleUrls: ['./consumption-details-view.component.scss'],
	animations: [fadeSlideInOut],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MtxLoaderModule,
		AlertComponent,
		MatIconModule,
		MatButtonToggleModule,
		StopInsetComponent,
		OpenLayersMapComponent,
		DecimalPipe,
		DateFnsPipe,
		MatSnackBarModule,
		MatBottomSheetModule,
		AfCardComponent,
		AfTitleComponent,
		AfLabelValueComponent,
		AfGridComponent,
		RouterLink,
		LocationsComponent,
		InputDrivingModeComponent,
		MatIconButton,
		MatAnchor,
		MatButton,
		MatProgressSpinner,
	],
	host: { class: 'selected-vehicle-page' },
})
export class ConsumptionDetailsViewComponent extends BaseComponent {
	readonly numOfColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly consumption = input.required<Consumption>();
	readonly previousConsumption = input<number | undefined>(undefined);
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	protected selectedVehicleService = inject(SelectedVehicleService);
	readonly consumptionId = input.required({ transform: (v) => numberAttribute(v) });

	selectedDrivingModes: string[] = [];
	selectedDrivingLocations: string[] = [];
	readonly sumLitres = computed(() =>
		this.consumption()
			.stopDtos?.map((stop) => stop.litres)
			.reduce((previousValue, currentValue) => previousValue + currentValue),
	);
	readonly sumCosts = computed(() =>
		this.consumption()
			.stopDtos?.map((stop) => stop.totalPrice ?? 0)
			.reduce((previousValue, currentValue) => previousValue + currentValue),
	);
	/*lostDrivingLocation = computed(() => {
		const drivingLocationsSum =
			(this.consumptionEntity().cityDriving ?? 0) +
			(this.consumptionEntity().ruralDriving ?? 0) +
			(this.consumptionEntity().motorwayDriving ?? 0);
		if (drivingLocationsSum > 0 && drivingLocationsSum < this.consumptionEntity().tripKilometres! * 0.95) {
			return this.consumptionEntity().tripKilometres! - drivingLocationsSum;
		}
		return undefined;
	});*/
	readonly unknownDistanceType = computed(() =>
		this.consumption().tripKilometres! -
			((this.consumption().cityDriving ?? 0) +
				(this.consumption().motorwayDriving ?? 0) +
				(this.consumption().ruralDriving ?? 0)) >
		this.consumption().tripKilometres! * 0.05
			? this.consumption().tripKilometres! -
				((this.consumption().cityDriving ?? 0) +
					(this.consumption().motorwayDriving ?? 0) +
					(this.consumption().ruralDriving ?? 0))
			: undefined,
	);
	readonly severities = signal<Severity[]>([]);
	readonly consumptionColour = computed(() => {
		return ConsumptionIconColour.getColour(this.severities() ?? [], this.consumption(), this.previousConsumption());
	});
	readonly showMap = signal(false);
	readonly hasFuelCost = computed(() => this.consumption().stopDtos.every((value) => value.pricePerLitre));
	readonly showLocation = computed(
		() =>
			(this.consumption().cityDriving !== 0 && this.consumption().cityDriving != null) ||
			(this.consumption().ruralDriving !== 0 && this.consumption().ruralDriving != null) ||
			(this.consumption().motorwayDriving !== 0 && this.consumption().motorwayDriving != null),
	);
	readonly showDrivingStyle = computed(
		() =>
			this.consumption().normalDriving ||
			this.consumption().ecoDriving ||
			this.consumption().stuckInQueues ||
			this.consumption().spiritedDriving ||
			this.consumption().roofBox,
	);
	readonly showOptionForMap = computed(() =>
		this.consumption().stopDtos.some((stop) => stop.latitude && stop.longitude),
	);
	readonly priceOfKilometre = computed(
		() =>
			(this.consumption()
				.stopDtos.map((value) => value.pricePerLitre!)
				.reduce((previousValue, currentValue) => previousValue + currentValue) /
				this.consumption().stopDtos.length) *
			this.consumption().consumption!,
	);
	protected readonly ConsumptionIconColour = ConsumptionIconColour;
	private communicator = inject(CommunicatorService);

	private bottomSheet = inject(MatBottomSheet);

	constructor() {
		super('medium', 'large');

		this.severities.set(this.communicator.severities);

		effect(() => {
			if (this.consumption().motorwayDriving) {
				this.selectedDrivingLocations.push('motorway');
			}
			if (this.consumption().cityDriving) {
				this.selectedDrivingLocations.push('city');
			}
			if (this.consumption().ruralDriving) {
				this.selectedDrivingLocations.push('rural');
			}
			if (this.consumption().normalDriving) {
				this.selectedDrivingModes.push('normal');
			}
			if (this.consumption().ecoDriving) {
				this.selectedDrivingModes.push('eco');
			}
			if (this.consumption().stuckInQueues) {
				this.selectedDrivingModes.push('queue');
			}
			if (this.consumption().spiritedDriving) {
				this.selectedDrivingModes.push('spirited');
			}
			if (this.consumption().roofBox) {
				this.selectedDrivingModes.push('roofBox');
			}
		});
	}

	openConsumptionEditBottomSheet(): void {
		this.bottomSheet.open(EditPartConsumptionBottomSheetComponent, {
			data: { consumptionId: this.consumptionId(), vehicleId: this.vehicleId() },
			autoFocus: 'dialog',
		});
	}
}
