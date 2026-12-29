import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	effect,
	ElementRef,
	inject,
	input,
	viewChild,
} from '@angular/core';
import { Chart } from 'chart.js/auto';

export interface DoughnutSegment {
	label: string;
	value: number;
	color: string;
	meta?: string;
	tooltip?: string;
}

@Component({
	selector: 'app-af-doughnut-chart',
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './af-doughnut-chart.component.html',
	styleUrl: './af-doughnut-chart.component.scss',
})
export class AfDoughnutChartComponent {
	readonly segments = input.required<DoughnutSegment[]>();
	readonly centerValue = input<string | number>('');
	readonly centerLabel = input<string>('');
	readonly size = input<'medium' | 'large'>('medium');

	private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
	private readonly destroyRef = inject(DestroyRef);
	private chart?: Chart<'doughnut', number[], string>;

	constructor() {
		effect(() => {
			const canvasEl = this.canvas()?.nativeElement;
			const segs = this.segments();
			if (!canvasEl || segs.length === 0) {
				return;
			}
			this.renderChart(canvasEl, segs);
		});

		this.destroyRef.onDestroy(() => {
			this.chart?.destroy();
		});
	}

	private renderChart(canvasEl: HTMLCanvasElement, segs: DoughnutSegment[]): void {
		const labels = segs.map((s) => s.label);
		const data = segs.map((s) => s.value);
		const colors = segs.map((s) => s.color);

		if (this.chart) {
			this.chart.data.labels = labels;
			this.chart.data.datasets[0].data = data;
			this.chart.data.datasets[0].backgroundColor = colors;
			this.chart.options.plugins!.tooltip!.callbacks!.label = (ctx) => {
				const seg = segs[ctx.dataIndex];
				return seg?.tooltip ?? `${ctx.label}: ${ctx.formattedValue}`;
			};
			this.chart.update();
			return;
		}

		this.chart = new Chart(canvasEl, {
			type: 'doughnut',
			data: {
				labels,
				datasets: [
					{
						data,
						backgroundColor: colors,
						borderColor: 'transparent',
						borderWidth: 2,
						hoverOffset: 4,
					},
				],
			},
			options: {
				responsive: true,
				maintainAspectRatio: true,
				cutout: '66%',
				plugins: {
					legend: { display: false },
					tooltip: {
						callbacks: {
							label: (ctx) => {
								const seg = segs[ctx.dataIndex];
								return seg?.tooltip ?? `${ctx.label}: ${ctx.formattedValue}`;
							},
						},
					},
				},
			},
		});
	}
}
