import { ChangeDetectionStrategy, Component, input, numberAttribute, output } from '@angular/core';
import { MatIconAnchor, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';

import { LocationsComponent } from '../../../fuel/components/locations/locations.component';
import { Route } from '../../entities/route';

@Component({
	selector: 'app-basic-route-card',
	imports: [LocationsComponent, MatCard, MatIcon, MatIconAnchor, MatIconButton],
	templateUrl: './basic-route-card.component.html',
	styleUrl: './basic-route-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasicRouteCardComponent {
	readonly route = input.required<Route>();
	readonly vehicleId = input.required({ transform: numberAttribute });

	deleteClicked = output();
}
