import { DecimalPipe } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	computed,
	DestroyRef,
	effect,
	ElementRef,
	inject,
	input,
	signal,
	viewChild,
} from '@angular/core';
import { Chart } from 'chart.js/auto';
import { ChoroplethController, ColorScale, GeoFeature, ProjectionScale } from 'chartjs-chart-geo';
import * as countriesLib from 'i18n-iso-countries';
import countryDataEn from 'i18n-iso-countries/langs/en.json';
import countryDataSl from 'i18n-iso-countries/langs/sl.json';

import { CountryStat } from '../../entities/country-stat';

countriesLib.registerLocale(countryDataSl);
countriesLib.registerLocale(countryDataEn);

interface EuropeGeoFeature {
	type: 'Feature';
	properties: {
		iso2: string;
		name: string;
	};
	geometry: unknown;
}

interface EuropeGeoCollection {
	type: 'FeatureCollection';
	features: EuropeGeoFeature[];
}

let geoRegistered = false;
let europeGeoCache: Promise<EuropeGeoCollection> | undefined;

function ensureGeoRegistered(): void {
	if (geoRegistered) {
		return;
	}
	Chart.register(ChoroplethController, GeoFeature, ProjectionScale, ColorScale);
	geoRegistered = true;
}

function loadEuropeGeo(): Promise<EuropeGeoCollection> {
	if (!europeGeoCache) {
		europeGeoCache = fetch('/assets/maps/europe.geo.json').then((res) => {
			if (!res.ok) {
				throw new Error(`Failed to load Europe map (${res.status})`);
			}
			return res.json() as Promise<EuropeGeoCollection>;
		});
	}
	return europeGeoCache;
}

const GREEN_RAMP = [
	{ t: 0.0, r: 200, g: 255, b: 192 },
	{ t: 0.35, r: 111, g: 222, b: 113 },
	{ t: 0.7, r: 53, g: 165, b: 65 },
	{ t: 1.0, r: 0, g: 110, b: 29 },
];

function interpolateGreen(value: number): string {
	if (value <= 0) {
		return '#e3e7e0';
	}
	const clamped = Math.min(1, Math.max(0, value));
	for (let i = 1; i < GREEN_RAMP.length; i++) {
		const prev = GREEN_RAMP[i - 1];
		const curr = GREEN_RAMP[i];
		if (clamped <= curr.t) {
			const localT = (clamped - prev.t) / (curr.t - prev.t);
			const r = Math.round(prev.r + (curr.r - prev.r) * localT);
			const g = Math.round(prev.g + (curr.g - prev.g) * localT);
			const b = Math.round(prev.b + (curr.b - prev.b) * localT);
			return `rgb(${r}, ${g}, ${b})`;
		}
	}
	const last = GREEN_RAMP[GREEN_RAMP.length - 1];
	return `rgb(${last.r}, ${last.g}, ${last.b})`;
}

@Component({
	selector: 'app-af-europe-map-chart',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DecimalPipe],
	templateUrl: './af-europe-map-chart.component.html',
	styleUrl: './af-europe-map-chart.component.scss',
})
export class AfEuropeMapChartComponent {
	readonly countries = input.required<CountryStat[]>();
	readonly loadFailed = signal(false);

	private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
	private readonly destroyRef = inject(DestroyRef);
	private readonly geoFeatures = signal<EuropeGeoFeature[] | undefined>(undefined);
	private chart?: Chart;

	readonly rankedCountries = computed(() => [...this.countries()].sort((a, b) => b.stopCount - a.stopCount));
	private readonly maxCount = computed(() => Math.max(0, ...this.countries().map((c) => c.stopCount)));

	constructor() {
		ensureGeoRegistered();

		void loadEuropeGeo()
			.then((geo) => {
				this.geoFeatures.set(geo.features);
			})
			.catch((err) => {
				console.error('Failed to load Europe GeoJSON', err);
				this.loadFailed.set(true);
			});

		effect(() => {
			const canvasEl = this.canvas()?.nativeElement;
			const features = this.geoFeatures();
			const stats = this.countries();
			if (!canvasEl || !features) {
				return;
			}
			this.renderChart(canvasEl, features, stats);
		});

		this.destroyRef.onDestroy(() => {
			this.chart?.destroy();
		});
	}

	getCountryName(code: string): string {
		return countriesLib.getName(code, 'sl') ?? code;
	}

	colorForCount(count: number): string {
		const max = this.maxCount();
		if (count <= 0 || max <= 0) {
			return interpolateGreen(0);
		}
		return interpolateGreen(Math.log1p(count) / Math.log1p(max));
	}

	private renderChart(canvasEl: HTMLCanvasElement, features: EuropeGeoFeature[], stats: CountryStat[]): void {
		const byCode = new Map(stats.map((c) => [c.countryCode.toUpperCase(), c]));
		const max = Math.max(0, ...stats.map((c) => c.stopCount));

		const labels = features.map((f) => this.getCountryName(f.properties.iso2));
		const data = features.map((f) => {
			const stat = byCode.get(f.properties.iso2.toUpperCase());
			const count = stat?.stopCount ?? 0;
			const value = count > 0 && max > 0 ? Math.log1p(count) / Math.log1p(max) : 0;
			return { feature: f, value };
		});

		const tooltipLabel = (ctx: { dataIndex: number }) => {
			const feature = features[ctx.dataIndex];
			const code = feature?.properties.iso2 ?? '';
			const name = this.getCountryName(code);
			const stat = byCode.get(code.toUpperCase());
			if (!stat || stat.stopCount <= 0) {
				return `${name}: 0×`;
			}
			const litres = stat.totalLitres.toFixed(1).replace('.', ',');
			return `${name}: ${stat.stopCount}× (${litres} l)`;
		};

		if (this.chart) {
			this.chart.data.labels = labels;
			this.chart.data.datasets[0].data = data as never;
			this.chart.options.plugins!.tooltip!.callbacks!.label = tooltipLabel as never;
			this.chart.update();
			return;
		}

		const config = {
			type: 'choropleth' as const,
			data: {
				labels,
				datasets: [
					{
						label: 'Države tankanja',
						outline: features,
						data,
						borderColor: '#ffffff',
						borderWidth: 0.8,
						hoverBorderColor: '#171d16',
						hoverBorderWidth: 1.4,
					},
				],
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				showOutline: false,
				showGraticule: false,
				plugins: {
					legend: { display: false },
					tooltip: {
						callbacks: {
							label: tooltipLabel,
						},
					},
				},
				scales: {
					projection: {
						axis: 'x',
						projection: 'mercator',
					},
					color: {
						axis: 'x',
						display: false,
						domain: [0, 1],
						interpolate: (v: number) => interpolateGreen(v),
					},
				},
			},
		};

		this.chart = new Chart(canvasEl, config as never);
	}
}
