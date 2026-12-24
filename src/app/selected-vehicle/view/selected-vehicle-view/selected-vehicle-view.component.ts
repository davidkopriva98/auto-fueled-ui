import { ChangeDetectionStrategy, Component, effect, inject, input, numberAttribute } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfCardButtonsComponent } from '../../../shared/components/af-card-buttons/af-card-buttons.component';
import { SelectedVehiclePropertiesDirective } from '../../directives/selected-vehicle-properties.directive';
import { SelectedVehicleService } from '../../services/selected-vehicle.service';

@Component({
	selector: 'app-selected-vehicle-view',
	imports: [AfCardButtonsComponent, AfCardComponent, AfNavbarComponent, RouterOutlet],
	templateUrl: './selected-vehicle-view.component.html',
	styleUrl: './selected-vehicle-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'page-column' },
})
export class SelectedVehicleViewComponent extends SelectedVehiclePropertiesDirective {
	readonly vehicleId = input.required({ transform: numberAttribute });
	private selectedVehicleService = inject(SelectedVehicleService);

	constructor() {
		super();
		effect(() => {
			this.selectedVehicleService.vehicleId.set(this.vehicleId());
		});
		this.destroy.onDestroy(() => {
			this.selectedVehicleService.vehicleId.set(null);
		});
	}
}
