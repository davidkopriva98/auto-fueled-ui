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
import { Consumption } from '../../../entities/consumption';
import { DecimalPipe } from '@angular/common';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { fadeSlideInOut } from '../../../animations/animations';
import { Severity } from '../../../entities/severity';
import { CommunicatorService } from '../../services/communicator.service';
import { ConsumptionIconColour } from '../../helpers/consumption-icon-colour';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { OpenLayersMapComponent } from '../../../map/components/open-layers-map/open-layers-map.component';
import { StopInsetComponent } from '../../components/stop-inset/stop-inset.component';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { AlertComponent } from '../../../components/alert/alert.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BaseComponent } from '../../../helpers/base-component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { RouterLink } from '@angular/router';
import { LocationsComponent } from '../../components/locations/locations.component';
import { InputDrivingModeComponent } from '../../components/input-driving-mode/input-driving-mode.component';
import { MatAnchor, MatIconButton } from '@angular/material/button';
import { EditPartConsumptionBottomSheetComponent } from '../../components/edit-part-consumption-bottom-sheet/edit-part-consumption-bottom-sheet.component';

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
	],
	host: { class: 'selected-vehicle-page' },
})
export class ConsumptionDetailsViewComponent extends BaseComponent {
	readonly numOfColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly consumptionEntity = input.required<Consumption>({ alias: 'consumption' });
	readonly previousConsumption = input<number | undefined>(undefined);
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });
	readonly consumptionId = input.required({ transform: (v) => numberAttribute(v) });

	selectedDrivingModes: string[] = [];
	selectedDrivingLocations: string[] = [];
	readonly sumLitres = computed(() =>
		this.consumptionEntity()
			.stopDtos?.map((stop) => stop.litres)
			.reduce((previousValue, currentValue) => previousValue + currentValue),
	);
	readonly sumCosts = computed(() =>
		this.consumptionEntity()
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
		this.consumptionEntity().tripKilometres! -
			((this.consumptionEntity().cityDriving ?? 0) +
				(this.consumptionEntity().motorwayDriving ?? 0) +
				(this.consumptionEntity().ruralDriving ?? 0)) >
		this.consumptionEntity().tripKilometres! * 0.05
			? this.consumptionEntity().tripKilometres! -
				((this.consumptionEntity().cityDriving ?? 0) +
					(this.consumptionEntity().motorwayDriving ?? 0) +
					(this.consumptionEntity().ruralDriving ?? 0))
			: undefined,
	);
	severities: Severity[] = [];
	readonly showMap = signal(false);
	readonly hasFuelCost = computed(() => this.consumptionEntity().stopDtos.every((value) => value.pricePerLitre));
	readonly showLocation = computed(
		() =>
			(this.consumptionEntity().cityDriving !== 0 && this.consumptionEntity().cityDriving != null) ||
			(this.consumptionEntity().ruralDriving !== 0 && this.consumptionEntity().ruralDriving != null) ||
			(this.consumptionEntity().motorwayDriving !== 0 && this.consumptionEntity().motorwayDriving != null),
	);
	readonly showDrivingStyle = computed(
		() =>
			this.consumptionEntity().normalDriving ||
			this.consumptionEntity().ecoDriving ||
			this.consumptionEntity().stuckInQueues ||
			this.consumptionEntity().spiritedDriving ||
			this.consumptionEntity().roofBox,
	);
	readonly showOptionForMap = computed(() =>
		this.consumptionEntity().stopDtos.some((stop) => stop.latitude && stop.longitude),
	);
	readonly priceOfKilometre = computed(
		() =>
			(this.consumptionEntity()
				.stopDtos.map((value) => value.pricePerLitre!)
				.reduce((previousValue, currentValue) => previousValue + currentValue) /
				this.consumptionEntity().stopDtos.length) *
			this.consumptionEntity().consumption!,
	);
	protected readonly ConsumptionIconColour = ConsumptionIconColour;
	private communicator = inject(CommunicatorService);

	private bottomSheet = inject(MatBottomSheet);

	constructor() {
		super('medium', 'large');

		this.severities = this.communicator.severities;

		effect(() => {
			if (this.consumptionEntity().motorwayDriving) {
				this.selectedDrivingLocations.push('motorway');
			}
			if (this.consumptionEntity().cityDriving) {
				this.selectedDrivingLocations.push('city');
			}
			if (this.consumptionEntity().ruralDriving) {
				this.selectedDrivingLocations.push('rural');
			}
			if (this.consumptionEntity().normalDriving) {
				this.selectedDrivingModes.push('normal');
			}
			if (this.consumptionEntity().ecoDriving) {
				this.selectedDrivingModes.push('eco');
			}
			if (this.consumptionEntity().stuckInQueues) {
				this.selectedDrivingModes.push('queue');
			}
			if (this.consumptionEntity().spiritedDriving) {
				this.selectedDrivingModes.push('spirited');
			}
			if (this.consumptionEntity().roofBox) {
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
