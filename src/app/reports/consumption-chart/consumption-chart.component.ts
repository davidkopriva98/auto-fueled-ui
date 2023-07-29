import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ActiveElement, Chart, ChartEvent } from 'chart.js/auto';
import { format } from 'date-fns';
import { sl } from 'date-fns/locale';
import { Severity } from '../../entities/severity';
import { Gradient } from 'chartjs-plugin-gradient/types/options';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ConsumptionBareBone } from '../../entities/consumption-bare-bone';

@Component({
	selector: 'app-consumption-chart',
	standalone: true,
	imports: [CommonModule, MatSnackBarModule],
	templateUrl: './consumption-chart.component.html',
	styleUrls: ['./consumption-chart.component.scss'],
})
export class ConsumptionChartComponent implements OnInit, OnDestroy, AfterViewInit {
	@ViewChild('consumptionChart') consumptionChart?: ElementRef<HTMLCanvasElement>;

	vehicleConsumptions: ConsumptionBareBone[] = [];
	protected vehicleSeverities: Severity[] = [];
	protected vehicleId!: number;

	private chart?: Chart<'line', number[], string>;

	constructor(
		private ngZone: NgZone,
		private route: ActivatedRoute,
		private snackbar: MatSnackBar,
		private router: Router
	) {}

	ngOnInit(): void {
		this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
		this.vehicleSeverities = this.route.snapshot.data['severity'];
		this.vehicleConsumptions = this.route.snapshot.data['consumption'];
		this.vehicleConsumptions = this.vehicleConsumptions.filter((consumption) => consumption.consumption);
	}

	ngAfterViewInit(): void {
		this.ngZone.runOutsideAngular(() => {
			this.initChart();
		});
	}

	ngOnDestroy(): void {
		this.chart?.destroy();
	}

	openConsumption = (event: ChartEvent, elements: ActiveElement[], chart: Chart) => {
		if (elements.length > 0) {
			const index = elements[0].index;

			const cons = this.vehicleConsumptions[index];
			if (cons) {
				this.ngZone.run(() => {
					this.snackbar
						.open(
							`Poraba: ${cons.consumption}, dne: ${format(new Date(cons.date), 'eee MMM yyyy', { locale: sl })}`,
							'Odpri',
							{ duration: 4000 }
						)
						.onAction()
						.subscribe((value) => {
							void this.router.navigate([`/vehicle/${this.vehicleId}/fuel/${cons.id}`]);
						});
				});
			}
		}
	};

	private initChart(): void {
		// Create the line chart

		const minConsumption: ConsumptionBareBone = this.vehicleConsumptions.reduce((previousValue, currentValue) => {
			return (previousValue.consumption ?? 0) < (currentValue.consumption ?? 0) ? previousValue : currentValue;
		});
		const maxConsumption: ConsumptionBareBone = this.vehicleConsumptions.reduce((previousValue, currentValue) => {
			return (previousValue.consumption ?? 0) > (currentValue.consumption ?? 0) ? previousValue : currentValue;
		});

		const consumptionValues: number[] = this.vehicleConsumptions.map((consumption) => consumption.consumption!);
		let floatingAverage: number[] = [];
		consumptionValues.forEach((cons, index) => {
			if (index === 0) {
				floatingAverage.push(cons);
			} else {
				floatingAverage.push(Number((consumptionValues.slice(0, index).reduce((a, b) => a + b) / index).toFixed(2)));
			}
		});

		const ctx = this.consumptionChart!.nativeElement.getContext('2d')!;
		this.chart = new Chart(ctx, {
			type: 'line',
			data: {
				labels: this.vehicleConsumptions.map((consumption) =>
					format(new Date(consumption.date), 'eee MMM yyyy', { locale: sl })
				),
				datasets: [
					{
						label: 'Poraba goriva',
						data: consumptionValues,
						showLine: true,
						pointBorderColor: this.getGradient(),
						pointBackgroundColor: 'rgb(255,255,255)',
						tension: 0.5,
						gradient: {
							borderColor: {
								axis: 'y',
								colors: this.getSeverityToGradient(),
							},
						},
						pointRadius: 5,
						pointBorderWidth: 3,
						pointHoverRadius: 6,
						pointHoverBorderWidth: 4,
					},
					{
						label: 'Povprečje',
						data: floatingAverage,
						borderColor: 'rgba(75, 192, 192, 1)',
						pointRadius: 0,
						pointHitRadius: 0,
						tension: 0.4,
						fill: false,
					},
				],
			},
			options: {
				transitions: {
					zoom: {
						animation: {
							duration: 1000,
							easing: 'easeInOutCubic',
						},
					},
				},
				maintainAspectRatio: false,
				plugins: {
					legend: {
						display: false,
					},
					zoom: {
						limits: {
							x: { minRange: 10 },
						},
						zoom: {
							wheel: {
								enabled: true,
							},
							pinch: {
								enabled: true,
							},
							mode: 'x',
						},
						pan: {
							enabled: true,
							mode: 'x',
						},
					},
				},
				responsive: true,
				scales: {
					y: {
						min: (minConsumption.consumption ?? 0) * 0.93,
						max: (maxConsumption.consumption ?? 0) * 1.03,
					},
					x: {
						ticks: {
							autoSkip: false,
						},
					},
				},
				onClick: this.openConsumption,
			},
		});
	}

	private getSeverityToGradient(): Gradient {
		if (this.vehicleSeverities.length === 0) {
			return { 0: 'rgb(87,75,192)' };
		} else {
			let gradient: Gradient = {};
			this.vehicleSeverities.forEach((severity) => {
				// @ts-ignore
				gradient[severity.min ?? 0] = severity.hex;
			});
			return gradient;
		}
	}

	private getGradient(): string | string[] {
		if (this.vehicleSeverities.length === 0) {
			return 'rgb(87,75,192)';
		} else {
			return this.vehicleConsumptions.map((consumption) => {
				const correctSeverity = this.vehicleSeverities.find((value) => {
					const newMin = value.min ?? Number.MIN_VALUE;
					const newMax = value.max ?? Number.MAX_VALUE;
					return consumption!.consumption! >= newMin && consumption!.consumption! < newMax;
				});
				return correctSeverity?.hex ?? 'rgb(87,75,192)';
			});
		}
	}
}
