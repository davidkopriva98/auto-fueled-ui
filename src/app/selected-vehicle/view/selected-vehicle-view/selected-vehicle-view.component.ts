import { ChangeDetectionStrategy, Component, input, numberAttribute } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfCardButtonsComponent } from '../../../shared/components/af-card-buttons/af-card-buttons.component';
import { SelectedVehiclePropertiesDirective } from '../../directives/selected-vehicle-properties.directive';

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
}
