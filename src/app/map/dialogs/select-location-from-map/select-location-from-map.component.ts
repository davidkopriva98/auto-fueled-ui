import { ChangeDetectionStrategy, Component, effect, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

import { OpenLayersMapComponent } from '../../components/open-layers-map/open-layers-map.component';
import { LatLong } from '../../entities/lat-lon';

@Component({
	selector: 'app-select-location-map',
	imports: [MatDialogContent, MatDialogActions, MatDialogClose, MatButton, MatProgressSpinner, OpenLayersMapComponent],
	templateUrl: './select-location-from-map.component.html',
	styleUrl: './select-location-from-map.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectLocationFromMapComponent {
	protected readonly selectedLocation = signal<LatLong | undefined>(undefined);
	protected readonly saveDisabled = signal(true);

	constructor() {
		effect(() => {
			this.saveDisabled.set(this.selectedLocation() === undefined);
		});
	}

	updateSelectedPoint(point?: LatLong) {
		if (point) {
			this.selectedLocation.set({ ...point, iconPath: '/assets/icons/pin-location-icon.svg', iconColour: '#000' });
		} else {
			this.selectedLocation.set(undefined);
		}
	}
}
