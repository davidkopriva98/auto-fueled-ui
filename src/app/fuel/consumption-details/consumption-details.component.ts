import { Component, OnInit } from '@angular/core';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { Consumption } from '../../entities/consumption';
import { DecimalPipe, Location, NgFor, NgIf } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { fadeSlideInOut } from '../../animations';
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

@Component({
	selector: 'app-consumption-details',
	templateUrl: './consumption-details.component.html',
	styleUrls: ['./consumption-details.component.scss'],
	animations: [fadeSlideInOut],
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
	],
})
export class ConsumptionDetailsComponent implements OnInit {
	consumptionEntity?: Consumption;
	selectedDrivingModes: string[] = [];
	selectedDrivingLocations: string[] = [];
	sumLitres?: number;
	sumCosts?: number;
	previousConsumption?: number;
	showMap = false;
	lostDrivingLocation?: number;
	severities: Severity[] = [];

	loading = true;
	vehicleId!: number;
	protected readonly ConsumptionIconColour = ConsumptionIconColour;
	protected readonly Math = Math;
	private consumptionId?: number;

	constructor(
		private consumptionRestApi: ConsumptionRestApiService,
		private route: ActivatedRoute,
		private location: Location,
		private snackBar: MatSnackBar,
		private communicator: CommunicatorService
	) {}

	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
		this.consumptionId = this.route.snapshot.params['consumptionId'];
		this.previousConsumption = this.route.snapshot.queryParams['prevCons'];
		this.severities = this.communicator.severities;

		this.consumptionRestApi.getConsumptionsById(this.vehicleId!, this.consumptionId!).subscribe({
			next: (response) => {
				this.consumptionEntity = response;
				this.calculateSums();
				this.showDrivingData();
				this.checkForUnknownRoad();
				setTimeout(() => (this.loading = false), 300);
			},
			error: (err: HttpErrorResponse) => {
				this.snackBar.open(`Napaka pri nalaganju podatkov (${err.status}).`, 'OK');
				this.location.back();
			},
		});
	}

	showLocation(): boolean {
		return (
			this.consumptionEntity!.cityDriving != null ||
			this.consumptionEntity!.ruralDriving != null ||
			this.consumptionEntity!.motorwayDriving != null
		);
	}

	showDrivingStyle(): boolean {
		return (
			this.consumptionEntity!.normalDriving ||
			this.consumptionEntity!.ecoDriving ||
			this.consumptionEntity!.stuckInQueues ||
			this.consumptionEntity!.spiritedDriving
		);
	}

	hasGps(): boolean {
		return this.consumptionEntity!.stopDtos.some((stop) => stop.latitude && stop.longitude);
	}

	private checkForUnknownRoad(): void {
		const drivingLocationsSum =
			(this.consumptionEntity!.cityDriving ?? 0) +
			(this.consumptionEntity!.ruralDriving ?? 0) +
			(this.consumptionEntity!.motorwayDriving ?? 0);
		if (drivingLocationsSum > 0 && drivingLocationsSum < this.consumptionEntity!.tripKilometres! * 0.95) {
			this.lostDrivingLocation = this.consumptionEntity!.tripKilometres! - drivingLocationsSum;
		}
	}

	private calculateSums(): void {
		this.sumLitres = this.consumptionEntity?.stopDtos
			?.map((stop) => stop.litres)
			.reduce((previousValue, currentValue) => previousValue + currentValue);
		this.sumCosts = this.consumptionEntity?.stopDtos
			?.map((stop) => stop.totalPrice ?? 0)
			.reduce((previousValue, currentValue) => previousValue + currentValue);
	}

	private showDrivingData(): void {
		if (this.consumptionEntity?.motorwayDriving) {
			this.selectedDrivingLocations.push('motorway');
		}
		if (this.consumptionEntity?.cityDriving) {
			this.selectedDrivingLocations.push('city');
		}
		if (this.consumptionEntity?.ruralDriving) {
			this.selectedDrivingLocations.push('rural');
		}
		if (this.consumptionEntity?.normalDriving) {
			this.selectedDrivingModes.push('normal');
		}
		if (this.consumptionEntity?.ecoDriving) {
			this.selectedDrivingModes.push('eco');
		}
		if (this.consumptionEntity?.stuckInQueues) {
			this.selectedDrivingModes.push('queue');
		}
		if (this.consumptionEntity?.spiritedDriving) {
			this.selectedDrivingModes.push('spirited');
		}
	}
}
