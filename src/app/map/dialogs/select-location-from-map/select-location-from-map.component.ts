import { ChangeDetectionStrategy, Component, effect, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { OpenLayersMapSelectComponent } from '../../components/open-layers-map-select/open-layers-map-select.component';
import { MtxLoader } from '@ng-matero/extensions/loader';

@Component({
	selector: 'app-select-location-map',
	standalone: true,
	imports: [MatDialogContent, OpenLayersMapSelectComponent, MatDialogActions, MatDialogClose, MatButton, MtxLoader],
	templateUrl: './select-location-from-map.component.html',
	styleUrl: './select-location-from-map.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectLocationFromMapComponent {
	protected selectedLocation = signal<string[]>([]);
	protected saveDisabled = signal(true);

	constructor() {
		effect(
			() => {
				this.saveDisabled.set(this.selectedLocation().length !== 2);
			},
			{ allowSignalWrites: true },
		);
	}
}
