import { DecimalPipe, Location, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { getTime, parseISO } from 'date-fns';

import { ConsumptionStatistics } from '../../../entities/consumption-statistics';
import { BaseComponent } from '../../../helpers/base-component';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { VehiclesStateService } from '../../services/vehicles-state.service';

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
		NgOptimizedImage,
	],
	host: { class: 'selected-vehicle-page selected-vehicle-page--flex' },
})
export class VehicleAnalyticsComponent extends BaseComponent {
	readonly statistics = signal<ConsumptionStatistics | undefined>(undefined);
	readonly loading = computed(() => this.vehicle() == undefined || this.statistics() == undefined);
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly imageFailedToLoad = signal(false);
	readonly vehicleImage = computed(() => `vehicle/${this.vehicle()!.id}/image.png`);
	readonly vehicleVersion = computed(() => getTime(parseISO(this.vehicle()!.modifiedAt!)));
	protected vehicleId = input.required({ transform: (value: string) => Number.parseInt(value) });
	private consumptionApi = inject(ConsumptionRestApiService);
	private location = inject(Location);
	private snackbar = inject(MatSnackBar);
	private vehiclesState = inject(VehiclesStateService);
	readonly vehicle = computed(() => {
		const vehicleResult = this.vehiclesState.allVehicles().find((v) => v.id === this.vehicleId());
		if (vehicleResult === undefined) {
			this.snackbar.open('Napaka med pridobivanjem podatkov o vozilu', 'OK');
			this.location.back();
		}
		return vehicleResult;
	});

	constructor() {
		super();

		effect(() => {
			if (this.vehicleId() !== undefined) {
				this.getConsumptionStatistics();
			}
		});
	}

	onImageError() {
		this.imageFailedToLoad.set(true);
	}

	private getConsumptionStatistics(): void {
		this.consumptionApi.getConsumptionStatistics(this.vehicleId()).subscribe({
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
