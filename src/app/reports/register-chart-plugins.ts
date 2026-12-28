import { Chart } from 'chart.js/auto';
import gradient from 'chartjs-plugin-gradient';
import zoomPlugin from 'chartjs-plugin-zoom';

let registered = false;

export function registerChartPlugins(): void {
	if (registered) {
		return;
	}
	Chart.register([zoomPlugin, gradient]);
	registered = true;
}
