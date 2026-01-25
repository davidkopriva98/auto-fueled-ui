import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { OpenLayersMapComponent } from '../../../map/components/open-layers-map/open-layers-map.component';
import { GhRoute } from '../../../map/entities/gh-route';
import { Route } from '../../entities/route';

@Component({
	selector: 'app-selected-route-map',
	imports: [OpenLayersMapComponent],
	templateUrl: './selected-route-map.component.html',
	styleUrl: './selected-route-map.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectedRouteMapComponent {
	readonly selectedRoutes = input<Route[]>();
	readonly selectedGhRoutes = input<GhRoute[]>();

	readonly ghRoutes = computed<GhRoute[] | undefined>(() => {
		if (this.selectedGhRoutes()) {
			return this.selectedGhRoutes();
		} else if (this.selectedRoutes()) {
			return this.selectedRoutes()?.map(
				(r) =>
					({
						points: r.points,
						distance: r.totalDistance,
						distances: {
							cityKm: r.cityDriving,
							ruralKm: r.ruralDriving,
							motorwayKm: r.motorwayDriving,
						},
						best: true,
					}) as GhRoute,
			);
		}
		return undefined;
	});
}
