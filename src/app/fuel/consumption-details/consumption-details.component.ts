import {
	ChangeDetectionStrategy,
	Component,
	computed,
	Input,
	OnInit,
	Signal,
	signal,
	WritableSignal,
} from '@angular/core';
import { Consumption } from '../../entities/consumption';
import { DecimalPipe, Location, NgFor, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { fadeSlideInOut } from '../../animations/animations';
import { Severity } from '../../entities/severity';
import { CommunicatorService } from '../services/communicator.service';
import { ConsumptionIconColour } from '../helpers/consumption-icon-colour';
import { DateFnsPipe } from '../../pipes/date-fns.pipe';
import { OpenLayersMapComponent } from '../../map/components/open-layers-map/open-layers-map.component';
import { StopInsetComponent } from '../components/stop-inset/stop-inset.component';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { AlertComponent } from '../../components/alert/alert.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { LocationsComponent } from '../components/locations/locations.component';
import { InputDrivingModeComponent } from '../components/input-driving-mode/input-driving-mode.component';

@Component({
	selector: 'app-consumption-details',
	templateUrl: './consumption-details.component.html',
	styleUrls: ['./consumption-details.component.scss'],
	animations: [fadeSlideInOut],
	changeDetection: ChangeDetectionStrategy.OnPush,
	standalone: true,
	imports: [
		NavBarComponent,
		NgIf,
		MtxLoaderModule,
		AlertComponent,
		LabelManageComponent,
		MatIconModule,
		MatButtonToggleModule,
		NgFor,
		StopInsetComponent,
		OpenLayersMapComponent,
		DecimalPipe,
		DateFnsPipe,
		MatSnackBarModule,
		MatBottomSheetModule,
		LocationsComponent,
		InputDrivingModeComponent,
	],
})
export class ConsumptionDetailsComponent implements OnInit {
	@Input({ alias: 'consumption', required: true }) consumptionEntity!: Consumption;
	@Input() previousConsumption?: number;
	@Input({ required: true }) vehicleId!: number;
	@Input({ required: true }) consumptionId!: number;

	selectedDrivingModes: string[] = [];
	selectedDrivingLocations: string[] = [];
	sumLitres?: number;
	sumCosts?: number;
	lostDrivingLocation?: number;
	severities: Severity[] = [];

	showMap: WritableSignal<boolean> = signal(false);
	showLocation: WritableSignal<boolean> = signal(false);
	showDrivingStyle: WritableSignal<boolean> = signal(false);
	showOptionForMap: WritableSignal<boolean> = signal(false);

	protected readonly ConsumptionIconColour = ConsumptionIconColour;
	private sumsCalculated: WritableSignal<boolean> = signal(false);
	private drivingDataDisplayed: WritableSignal<boolean> = signal(false);
	private unknownRoadCalculated: WritableSignal<boolean> = signal(false);
	loading: Signal<boolean> = computed(
		() => !this.sumsCalculated() || !this.drivingDataDisplayed() || !this.unknownRoadCalculated(),
	);

	constructor(
		private location: Location,
		private snackBar: MatSnackBar,
		private communicator: CommunicatorService,
	) {}

	ngOnInit(): void {
		if (this.vehicleId == undefined || this.consumptionId == undefined) {
			this.snackBar.open(`Napaka pri nalaganju podatkov. Nepopolni podatki v URL naslovu.`, 'OK');
			this.location.back();
		}

		this.vehicleId = +this.vehicleId;
		this.consumptionId = +this.consumptionId;
		this.previousConsumption = this.previousConsumption ? +this.previousConsumption : undefined;
		this.severities = this.communicator.severities;

		this.showLocation.set(this.enableShowLocation());
		this.showDrivingStyle.set(this.enableShowDrivingStyle());
		this.showOptionForMap.set(this.hasGps());

		this.calculateSums();
		this.showDrivingData();
		this.checkForUnknownRoad();
	}

	hasFuelCost(): boolean {
		return this.consumptionEntity.stopDtos.every((value) => value.pricePerLitre);
	}

	priceOfKilometre(): number {
		return (
			(this.consumptionEntity.stopDtos
				.map((value) => value.pricePerLitre!)
				.reduce((previousValue, currentValue) => previousValue + currentValue) /
				this.consumptionEntity.stopDtos.length) *
			this.consumptionEntity.consumption!
		);
	}

	private enableShowLocation(): boolean {
		return (
			(this.consumptionEntity.cityDriving !== 0 && this.consumptionEntity.cityDriving != null) ||
			(this.consumptionEntity.ruralDriving !== 0 && this.consumptionEntity.ruralDriving != null) ||
			(this.consumptionEntity.motorwayDriving !== 0 && this.consumptionEntity.motorwayDriving != null)
		);
	}

	private enableShowDrivingStyle(): boolean {
		return (
			this.consumptionEntity.normalDriving ||
			this.consumptionEntity.ecoDriving ||
			this.consumptionEntity.stuckInQueues ||
			this.consumptionEntity.spiritedDriving
		);
	}

	private hasGps(): boolean {
		return this.consumptionEntity.stopDtos.some((stop) => stop.latitude && stop.longitude);
	}

	private checkForUnknownRoad(): void {
		const drivingLocationsSum =
			(this.consumptionEntity.cityDriving ?? 0) +
			(this.consumptionEntity.ruralDriving ?? 0) +
			(this.consumptionEntity.motorwayDriving ?? 0);
		if (drivingLocationsSum > 0 && drivingLocationsSum < this.consumptionEntity.tripKilometres! * 0.95) {
			this.lostDrivingLocation = this.consumptionEntity.tripKilometres! - drivingLocationsSum;
		}
		this.unknownRoadCalculated.set(true);
	}

	private calculateSums(): void {
		this.sumLitres = this.consumptionEntity.stopDtos
			?.map((stop) => stop.litres)
			.reduce((previousValue, currentValue) => previousValue + currentValue);
		this.sumCosts = this.consumptionEntity.stopDtos
			?.map((stop) => stop.totalPrice ?? 0)
			.reduce((previousValue, currentValue) => previousValue + currentValue);

		this.sumsCalculated.set(true);
	}

	private showDrivingData(): void {
		if (this.consumptionEntity.motorwayDriving) {
			this.selectedDrivingLocations.push('motorway');
		}
		if (this.consumptionEntity.cityDriving) {
			this.selectedDrivingLocations.push('city');
		}
		if (this.consumptionEntity.ruralDriving) {
			this.selectedDrivingLocations.push('rural');
		}
		if (this.consumptionEntity.normalDriving) {
			this.selectedDrivingModes.push('normal');
		}
		if (this.consumptionEntity.ecoDriving) {
			this.selectedDrivingModes.push('eco');
		}
		if (this.consumptionEntity.stuckInQueues) {
			this.selectedDrivingModes.push('queue');
		}
		if (this.consumptionEntity.spiritedDriving) {
			this.selectedDrivingModes.push('spirited');
		}
		if (this.consumptionEntity.roofBox) {
			this.selectedDrivingModes.push('roofBox');
		}

		this.drivingDataDisplayed.set(true);
	}
}
