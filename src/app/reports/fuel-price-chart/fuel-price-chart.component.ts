import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js/auto';
import { Stop } from '../../entities/stop';
import { format } from 'date-fns';
import { sl } from 'date-fns/locale';
import { Gradient } from 'chartjs-plugin-gradient/types/options';

@Component({
	selector: 'app-fuel-price-chart',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './fuel-price-chart.component.html',
	styleUrls: ['./fuel-price-chart.component.scss'],
})
export class FuelPriceChartComponent implements OnInit, OnDestroy, AfterViewInit {
	@ViewChild('pricePerLitreChart') pricePerLitreChart?: ElementRef<HTMLCanvasElement>;

	vehicleStop: Stop[] = [];
	protected vehicleId!: number;

	private chart?: Chart<'line', number[], string>;

	constructor(private ngZone: NgZone, private route: ActivatedRoute) {}

	ngOnInit(): void {
		this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
		this.vehicleStop = this.route.snapshot.data['stop'];
		this.vehicleStop = this.vehicleStop.filter((stop) => stop.pricePerLitre);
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

		const minPricePerLitre: Stop = this.vehicleStop.reduce((previousValue, currentValue) => {
			return (previousValue.pricePerLitre ?? 0) < (currentValue.pricePerLitre ?? 0) ? previousValue : currentValue;
		});
		const maxPricePerLitre: Stop = this.vehicleStop.reduce((previousValue, currentValue) => {
			return (previousValue.pricePerLitre ?? 0) > (currentValue.pricePerLitre ?? 0) ? previousValue : currentValue;
		});

		let gradient: Gradient = {};

		const pricePerLitreValues: number[] = this.vehicleStop.map((consumption) => consumption.pricePerLitre!);

		const sortedPPL: number[] = [...pricePerLitreValues].sort();

		gradient[sortedPPL[sortedPPL[0]]] = '#57bb8a';
		gradient[sortedPPL[Math.floor(sortedPPL.length * 0.2)]] = '#6aa84f';
		gradient[sortedPPL[Math.floor(sortedPPL.length * 0.65)]] = '#ffd666';
		gradient[sortedPPL[Math.floor(sortedPPL.length * 0.75)]] = '#e69138';
		gradient[sortedPPL[Math.floor(sortedPPL.length * 0.85)]] = '#e67c73';

		const ctx = this.pricePerLitreChart!.nativeElement.getContext('2d')!;
		this.chart = new Chart(ctx, {
			type: 'line',
			data: {
				labels: this.vehicleStop.map((stop) => format(new Date(stop.date), 'eee MMM yyyy', { locale: sl })),
				datasets: [
					{
						label: 'Cena litra',
						data: pricePerLitreValues,
						showLine: true,
						//pointBorderColor: this.getGradient(),
						pointBackgroundColor: 'rgb(255,255,255)',
						tension: 0.5,
						gradient: {
							borderColor: {
								axis: 'y',
								colors: gradient,
							},
						},
						pointRadius: 5,
						pointBorderWidth: 3,
						pointHoverRadius: 6,
						pointHoverBorderWidth: 4,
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
						min: (minPricePerLitre.pricePerLitre ?? 0) * 0.93,
						max: (maxPricePerLitre.pricePerLitre ?? 0) * 1.03,
					},
					x: {
						ticks: {
							autoSkip: false,
						},
					},
				},
			},
		});
	}
}
