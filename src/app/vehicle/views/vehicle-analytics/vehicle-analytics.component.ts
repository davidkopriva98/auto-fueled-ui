import { DatePipe, DecimalPipe, NgOptimizedImage } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

import { BaseComponent } from '../../../helpers/base-component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfTitleComponent } from '../../../shared/components/af-title/af-title.component';
import { AfDoughnutChartComponent, DoughnutSegment } from '../../components/af-doughnut-chart/af-doughnut-chart.component';
import { AfEuropeMapChartComponent } from '../../components/af-europe-map-chart/af-europe-map-chart.component';
import { VehicleStatistics } from '../../entities/vehicle-statistics';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { VehiclesStateService } from '../../services/vehicles-state.service';

const CATEGORY_COLORS = ['#026e00', '#1d6fa5', '#d97706', '#7c3aed', '#0d9488', '#dc2626', '#64748b'];

@Component({
	selector: 'app-vehicle-analytics',
	templateUrl: './vehicle-analytics.component.html',
	styleUrls: ['./vehicle-analytics.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		AfCardComponent,
		AfDoughnutChartComponent,
		AfEuropeMapChartComponent,
		AfGridComponent,
		AfLabelValueComponent,
		AfNoDataComponent,
		AfTitleComponent,
		DatePipe,
		DecimalPipe,
		MatChipsModule,
		MatIconModule,
		MatProgressSpinner,
		NgOptimizedImage,
		RouterLink,
	],
	host: { class: 'selected-vehicle-page' },
})
export class VehicleAnalyticsComponent extends BaseComponent {
	protected readonly vehicleId = input.required({ transform: (value: string) => Number.parseInt(value, 10) });
	readonly selectedPeriod = signal<string>('all');
	readonly imageFailedToLoad = signal(false);

	private readonly vehicleApi = inject(VehicleRestApiService);
	private readonly vehiclesState = inject(VehiclesStateService);

	readonly vehicle = computed(() => this.vehiclesState.allVehicles().find((v) => v.id === this.vehicleId()));
	readonly vehicleImage = computed(() => `vehicle/${this.vehicleId()}/image`);
	readonly vehicleVersion = computed(() => Date.parse(this.vehicle()?.modifiedAt ?? '') || 0);

	private readonly statsResource = httpResource<VehicleStatistics>(() =>
		this.vehicleApi.vehicleStatisticsUrl(this.vehicleId(), this.selectedPeriod()),
	);

	readonly stats = computed(() => (this.statsResource.hasValue() ? this.statsResource.value() : undefined));
	readonly isLoading = computed(() => this.statsResource.isLoading() && !this.statsResource.hasValue());
	readonly isRefreshing = computed(() => this.statsResource.isLoading() && this.statsResource.hasValue());
	readonly hasError = computed(() => Boolean(this.statsResource.error()));

	readonly fuelTypeLabel = computed(() => {
		const raw = this.vehicle()?.fuelType?.toLowerCase();
		switch (raw) {
			case 'petrol':
				return 'Bencin';
			case 'diesel':
				return 'Dizel';
			case 'electric':
				return 'Elektrika';
			case 'hybrid':
				return 'Hibrid';
			case 'lpg':
				return 'LPG';
			default:
				return this.vehicle()?.fuelType ?? '';
		}
	});

	readonly hasDrivingModes = computed(() => {
		const di = this.stats()?.drivingImpact;
		return Boolean(di && (di.ecoCount || di.normalCount || di.spiritedCount));
	});

	readonly hasRoadSplit = computed(() => {
		const di = this.stats()?.drivingImpact;
		return Boolean(di && (di.cityKm || di.ruralKm || di.motorwayKm));
	});

	readonly hasSeasons = computed(() => {
		const di = this.stats()?.drivingImpact;
		return Boolean(di && (di.winterCount || di.summerCount));
	});

	readonly tcoSegments = computed<DoughnutSegment[]>(() => {
		const cats = this.stats()?.costs?.categories ?? [];
		return cats
			.filter((c) => c.amount > 0)
			.map((cat, i) => ({
				label: cat.name,
				value: cat.amount,
				color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
				meta: `${Math.round(cat.amount)} € (${Math.round(cat.percentage)} %)`,
				tooltip: `${cat.name}: ${cat.amount.toFixed(2).replace('.', ',')} € (${cat.percentage.toFixed(1).replace('.', ',')} %)`,
			}));
	});

	readonly stationTotalStops = computed(() => {
		const stations = this.stats()?.fuelPrices?.topStations ?? [];
		if (stations.length === 0) {
			return 0;
		}
		const topStops = stations.reduce((sum, st) => sum + st.stopCount, 0);
		return Math.max(topStops, this.stats()?.fuel?.totalStopCount ?? 0);
	});

	readonly stationSegments = computed<DoughnutSegment[]>(() => {
		const stations = this.stats()?.fuelPrices?.topStations ?? [];
		if (stations.length === 0) {
			return [];
		}
		const segments: DoughnutSegment[] = stations.map((st, i) => {
			const litresPart = ` · ${Math.round(st.totalLitres)} l`;
			return {
				label: st.brand,
				value: st.stopCount,
				color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
				meta: `${st.stopCount}× (${Math.round(st.sharePercent)} %)`,
				tooltip: `${st.brand}: ${st.stopCount}× (${st.sharePercent.toFixed(1).replace('.', ',')} %)${litresPart}`,
			};
		});

		const topStops = stations.reduce((sum, st) => sum + st.stopCount, 0);
		const totalStops = this.stationTotalStops();
		const otherStops = totalStops - topStops;
		if (otherStops > 0) {
			const otherPct = (otherStops * 100) / totalStops;
			segments.push({
				label: 'Ostalo',
				value: otherStops,
				color: '#94a3b8',
				meta: `${otherStops}× (${Math.round(otherPct)} %)`,
				tooltip: `Ostalo: ${otherStops}× (${otherPct.toFixed(1).replace('.', ',')} %)`,
			});
		}
		return segments;
	});

	constructor() {
		super('medium', 'large');
	}

	onImageError(): void {
		this.imageFailedToLoad.set(true);
	}

	selectPeriod(period: string | undefined): void {
		if (period && period !== this.selectedPeriod()) {
			this.selectedPeriod.set(period);
		}
	}

	tyreTypeLabel(type: string): string {
		switch (type?.toLowerCase()) {
			case 'winter':
				return 'Zimske';
			case 'summer':
				return 'Letne';
			case 'all-season':
			case 'allseason':
				return 'Celoletne';
			default:
				return type;
		}
	}

	formatDelta(value: number | undefined): string {
		if (value === undefined) {
			return '';
		}
		const sign = value > 0 ? '+' : '';
		return `${sign}${value.toFixed(2).replace('.', ',')}`;
	}
}
