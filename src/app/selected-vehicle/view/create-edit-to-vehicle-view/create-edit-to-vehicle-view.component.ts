import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfNavbarComponent } from '../../../shared/components/af-navbar/af-navbar.component';
import { RouterOutlet } from '@angular/router';
import { SelectedVehiclePropertiesDirective } from '../../directives/selected-vehicle-properties.directive';

@Component({
	selector: 'app-create-edit-to-vehicle-view',
	imports: [AfCardComponent, AfNavbarComponent, RouterOutlet],
	templateUrl: './create-edit-to-vehicle-view.component.html',
	styleUrl: './create-edit-to-vehicle-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'page-column' },
})
export class CreateEditToVehicleViewComponent extends SelectedVehiclePropertiesDirective {}
