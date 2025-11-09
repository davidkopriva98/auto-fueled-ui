import { ChangeDetectionStrategy, Component, effect, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

import { OpenLayersMapSelectComponent } from '../../components/open-layers-map-select/open-layers-map-select.component';

@Component({
	selector: 'app-select-location-map',
	imports: [
		MatDialogContent,
		OpenLayersMapSelectComponent,
		MatDialogActions,
		MatDialogClose,
		MatButton,
		MatProgressSpinner,
	],
	templateUrl: './select-location-from-map.component.html',
	styleUrl: './select-location-from-map.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectLocationFromMapComponent {
	protected readonly selectedLocation = signal<[string, string] | undefined>(undefined);
	protected readonly saveDisabled = signal(true);

	constructor() {
		effect(() => {
			this.saveDisabled.set(this.selectedLocation() === undefined);
		});
	}
}
