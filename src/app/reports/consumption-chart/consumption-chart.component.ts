import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Consumption } from '../../entities/consumption';
import { ActiveElement, Chart, ChartEvent } from 'chart.js/auto';
import { format } from 'date-fns';
import { sl } from 'date-fns/locale';
import { Severity } from '../../entities/severity';
import { Gradient } from 'chartjs-plugin-gradient/types/options';

@Component({
	selector: 'app-consumption-chart',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './consumption-chart.component.html',
	styleUrls: ['./consumption-chart.component.scss'],
})
export class ConsumptionChartComponent implements OnInit, OnDestroy, AfterViewInit {
	@ViewChild('consumptionChart') consumptionChart?: ElementRef<HTMLCanvasElement>;

	vehicleConsumptions: Consumption[] = [];
	protected vehicleSeverities: Severity[] = [];
	protected vehicleId!: number;

	private chart?: Chart<'line', number[], string>;

	constructor(private ngZone: NgZone, private route: ActivatedRoute) {}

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

	private initChart(): void {
		// Create the line chart

		const minConsumption: Consumption = this.vehicleConsumptions.reduce((previousValue, currentValue) => {
			return (previousValue.consumption ?? 0) < (currentValue.consumption ?? 0) ? previousValue : currentValue;
		});
		const maxConsumption: Consumption = this.vehicleConsumptions.reduce((previousValue, currentValue) => {
			return (previousValue.consumption ?? 0) > (currentValue.consumption ?? 0) ? previousValue : currentValue;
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
						data: this.vehicleConsumptions.map((consumption) => consumption.consumption!),
						borderColor: this.getGradient(),
						pointBackgroundColor: this.getGradient(),
						fill: false,
						tension: 0.5,
						gradient: {
							borderColor: {
								axis: 'y',
								colors: this.getSeverityToGradient(),
							},
						},
					},
				],
			},
			options: {
				elements: {
					point: {
						radius: 5,
						hoverRadius: 5,
					},
				},
				transitions: {
					zoom: {
						animation: {
							duration: 300,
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
						min: (minConsumption.consumption ?? 0) * 0.95,
						max: (maxConsumption.consumption ?? 0) * 1.05,
					},
					x: {
						ticks: {
							autoSkip: false,
						},
					},
				},
				onClick(event: ChartEvent, elements: ActiveElement[], chart: Chart) {
					if (elements.length > 0) {
						const index = elements[0].index;
						console.log(elements[0]);
						/*const clickedData = this.vehicleConsumptions[index];

						// Show alert dialog with the clicked data
						alert(`Clicked on point: ${clickedData.consumption}`);*/
					}
				},
			},
		});
	}

	private getSeverityToGradient(): Gradient {
		if (this.vehicleSeverities.length === 0) {
			return { 0: 'rgba(75, 192, 192, 1)' };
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
			return 'rgba(75, 192, 192, 1)';
		} else {
			return this.vehicleConsumptions.map((consumption) => {
				const correctSeverity = this.vehicleSeverities.find((value) => {
					const newMin = value.min ?? Number.MIN_VALUE;
					const newMax = value.max ?? Number.MAX_VALUE;
					return consumption!.consumption! >= newMin && consumption!.consumption! < newMax;
				});
				return correctSeverity?.hex ?? 'rgba(75, 192, 192, 1)';
			});
		}
	}
}
