import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { AfCardButtonsComponent } from '../../../shared/components/af-card-buttons/af-card-buttons.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfNavbarComponent } from '../../../shared/components/af-navbar/af-navbar.component';
import { BaseComponent } from '../../../helpers/base-component';
import { RouterOutlet } from '@angular/router';

@Component({
	selector: 'app-selected-vehicle-view',
	imports: [AfCardButtonsComponent, AfCardComponent, AfNavbarComponent, RouterOutlet],
	templateUrl: './selected-vehicle-view.component.html',
	styleUrl: './selected-vehicle-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'page-column' },
})
export class SelectedVehicleViewComponent extends BaseComponent {
	readonly horizontalPadding = computed(() => (this.deviceSize.isHandset() ? 'medium' : 'extra-large'));
	readonly verticalPadding = computed(() => (this.deviceSize.isHandset() ? 'small' : 'large'));
}
