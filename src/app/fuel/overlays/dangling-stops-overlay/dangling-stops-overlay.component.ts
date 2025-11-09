import { ChangeDetectionStrategy, Component, input, numberAttribute } from '@angular/core';

import { Stop } from '../../../entities/stop';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { StopInsetComponent } from '../../components/stop-inset/stop-inset.component';

@Component({
	selector: 'app-dangling-stops-overlay',
	imports: [AfGridComponent, StopInsetComponent],
	templateUrl: './dangling-stops-overlay.component.html',
	styleUrl: './dangling-stops-overlay.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DanglingStopsOverlayComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
	readonly danglingStops = input.required<Stop[]>();
}
