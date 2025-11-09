import { Location } from '@angular/common';
import {
	ChangeDetectionStrategy,
	Component,
	EventEmitter,
	inject,
	input,
	numberAttribute,
	signal,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { Coordinate } from 'ol/coordinate';
import { BehaviorSubject } from 'rxjs';

import { fadeInOut, slideInOutV2 } from '../../../animations/animations';
import { BaseComponent } from '../../../helpers/base-component';
import { GeocodeSelectComponent } from '../../components/geocode-select/geocode-select.component';
import { OpenLayersMapRouteComponent } from '../../components/open-layers-map-route/open-layers-map-route.component';
import { PartRouteTypeSelectComponent } from '../../components/part-route-type-select/part-route-type-select.component';
import { RouteSelectComponent } from '../../components/route-select/route-select.component';
import { SearchForRouteComponent } from '../../components/search-for-route/search-for-route.component';
import { GHRoute, GHRouteBySpeed } from '../../entities/GHRoute';
import { NominatimGeocode } from '../../entities/NominatimGeocode';
import { TapLocation } from '../../enums/tap-location';
import { RouteToDrivingLocationsService } from '../../services/route-to-driving-locations.service';

@Component({
	selector: 'app-directions-map',
	imports: [
		MtxLoaderModule,
		MatFormFieldModule,
		MatInputModule,
		OpenLayersMapRouteComponent,
		MatIconModule,
		ReactiveFormsModule,
		MatButtonModule,
		MatButtonToggleModule,
		SearchForRouteComponent,
		GeocodeSelectComponent,
		RouteSelectComponent,
		PartRouteTypeSelectComponent,
		MatProgressSpinner,
	],
	templateUrl: './directions-map.component.html',
	styleUrl: './directions-map.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [slideInOutV2, fadeInOut],
})
export class DirectionsMapComponent extends BaseComponent {
	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	gpsDisabled = signal(false);
	selectedStartLocation = new EventEmitter<Coordinate>();
	selectedFinishLocation = new EventEmitter<Coordinate>();
	selectedWaypointLocation = new EventEmitter<Coordinate | undefined>();
	protected loading = signal(false);
	protected routesEvents = new EventEmitter<GHRoute[]>();
	protected zoomToRoad = new EventEmitter<unknown>();
	protected routePartEvent = new BehaviorSubject<GHRouteBySpeed | undefined>(undefined);
	protected previewRoute = new BehaviorSubject<number | undefined>(undefined);
	protected routes = signal<GHRoute[]>([]);
	protected geoSearchLocations = new BehaviorSubject<NominatimGeocode[]>([]);
	protected geoSearchMode = signal<TapLocation | undefined>(undefined);
	protected lastStep = new BehaviorSubject<boolean>(false);
	protected readonly TapLocation = TapLocation;
	private routePartIndex = -1;
	private routeToDrivingLocations = inject(RouteToDrivingLocationsService);
	private location = inject(Location);

	constructor() {
		super();
	}

	protected nextStep(): void {
		this.lastStep.next(true);
		const route = this.routes().at(this.previewRoute.getValue()!)!;
		this.routeToDrivingLocations.motorwaySum += route.motorwayDistance;
		this.nextRoutePart();
	}

	protected nextRoutePart(): void {
		this.routePartIndex++;
		const route = this.routes().at(this.previewRoute.getValue()!)!;

		if (this.routePartIndex >= route.routeBySpeeds.length) {
			this.loading.set(true);
			setTimeout(() => this.location.back(), 1250);
		} else {
			const routeBySpeed = route.routeBySpeeds[this.routePartIndex];
			routeBySpeed.points = this.routes()
				.at(this.previewRoute.getValue()!)!
				.points.slice(routeBySpeed.pointsIndex.at(0), routeBySpeed.pointsIndex.at(-1)! + 1);

			let motorway = false;
			for (let i = routeBySpeed.pointsIndex.at(0)!; i < routeBySpeed.pointsIndex.at(-1)!; i++) {
				if (route.motorwayPointsIndex.includes(i)) {
					motorway = true;
				}
			}

			if (motorway) {
				this.nextRoutePart();
			} else {
				this.routePartEvent.next(routeBySpeed);
			}
		}
	}

	protected chooseFromGeoSearch(locations: NominatimGeocode[], mode: TapLocation): void {
		this.geoSearchLocations.next(locations);
		this.geoSearchMode.set(mode);
	}

	protected clearLocation(mode: TapLocation): void {
		switch (mode) {
			case TapLocation.START:
				this.selectedStartLocation.emit(undefined);
				break;
			case TapLocation.FINISH:
				this.selectedFinishLocation.emit(undefined);
				break;
			case TapLocation.WAY_POINT:
				this.selectedWaypointLocation.emit(undefined);
				break;
		}
	}

	protected selectedLocationFromGeoSearch(location: NominatimGeocode): void {
		const coords: Coordinate = [+location.lon, +location.lat];
		switch (this.geoSearchMode()) {
			case TapLocation.START:
				this.selectedStartLocation.emit(coords);
				break;
			case TapLocation.FINISH:
				this.selectedFinishLocation.emit(coords);
				break;
			case TapLocation.WAY_POINT:
				this.selectedWaypointLocation.emit(coords);
				break;
		}
		this.geoSearchMode.set(undefined);
		this.geoSearchLocations.next([]);
	}

	protected addToRural(): void {
		this.routeToDrivingLocations.ruralSum += this.routePartEvent.getValue()!.distance;
		this.nextRoutePart();
	}

	protected addToCity(): void {
		this.routeToDrivingLocations.citySum += this.routePartEvent.getValue()!.distance;
		this.nextRoutePart();
	}

	protected addToMotorway(): void {
		this.routeToDrivingLocations.motorwaySum += this.routePartEvent.getValue()!.distance;
		this.nextRoutePart();
	}

	protected receiveRoutes(routes: GHRoute[]) {
		this.routes.set(routes);
		this.routesEvents.emit(routes);
	}
}
