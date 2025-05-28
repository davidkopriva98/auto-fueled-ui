import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { Vehicle } from '../../../entities/vehicle';
import { ConsumptionStatistics } from '../../../entities/consumption-statistics';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { DecimalPipe, Location } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatSidenavModule } from '@angular/material/sidenav';
import { BaseComponent } from '../../../helpers/base-component';
import { SafeUrl } from '@angular/platform-browser';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-vehicle-analytics',
	templateUrl: './vehicle-analytics.component.html',
	styleUrls: ['./vehicle-analytics.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MtxLoaderModule,
		MatIconModule,
		MatDividerModule,
		MatCardModule,
		DecimalPipe,
		MatSnackBarModule,
		MatBottomSheetModule,
		MatSidenavModule,
		AfGridComponent,
		AfLabelValueComponent,
		MatProgressSpinner,
	],
	host: { class: 'selected-vehicle-page' },
})
export class VehicleAnalyticsComponent extends BaseComponent {
	readonly vehicle = signal<Vehicle | undefined>(undefined);
	readonly statistics = signal<ConsumptionStatistics | undefined>(undefined);
	readonly loading = computed(() => this.vehicle() == undefined || this.statistics() == undefined);
	readonly imageUrl = computed<SafeUrl | undefined>(() => {
		if (this.vehicle() && this.vehicle()!.image && this.vehicle()!.image != null) {
			return this.vehicle()!.image;
		}
		return undefined;
	});
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	protected vehicleId = input.required({ transform: (value: string) => Number.parseInt(value) });
	private consumptionApi = inject(ConsumptionRestApiService);
	private vehicleApi = inject(VehicleRestApiService);
	private location = inject(Location);
	private snackbar = inject(MatSnackBar);

	constructor() {
		super();

		effect(() => {
			if (this.vehicleId() !== undefined) {
				this.getVehicle();
			}
		});
	}

	private getVehicle(): void {
		this.vehicleApi.getVehicle(this.vehicleId(), true).subscribe({
			next: (value) => {
				this.vehicle.set(value);
				this.getConsumptionStatistics();
			},
			error: (err) => {
				console.error('Error while fetching vehicle', err);
				this.snackbar.open('Napaka med pridobivanjem podatkov o vozilu', 'OK');
				this.location.back();
			},
		});
	}

	private getConsumptionStatistics(): void {
		this.consumptionApi.getConsumptionStatistics(this.vehicle()!.id!).subscribe({
			next: (stats) => {
				this.statistics.set(stats);
			},
			error: (err) => {
				console.error('Error while fetching stats', err);
				this.snackbar.open('Napaka med pridobivanjem podatkov o vozilu', 'OK');
				this.location.back();
			},
		});
	}
}
