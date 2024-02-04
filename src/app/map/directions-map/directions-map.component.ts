import { ChangeDetectionStrategy, Component, EventEmitter, inject, Input, OnChanges, signal } from '@angular/core';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { DecimalPipe, KeyValuePipe, Location, NgIf, NgOptimizedImage } from '@angular/common';
import { OpenLayersMapComponent } from '../components/open-layers-map/open-layers-map.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { OpenLayersMapRouteComponent } from '../components/open-layers-map-route/open-layers-map-route.component';
import { MatButtonModule, MatFabButton, MatIconButton } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule } from '@angular/forms';
import { GHRoute, GHRouteBySpeed } from '../entities/GHRoute';
import { BehaviorSubject } from 'rxjs';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { fadeInOut } from '../../animations/animations';
import { SearchForRouteComponent } from '../components/search-for-route/search-for-route.component';
import { Coordinate } from 'ol/coordinate';
import { RouteToDrivingLocationsService } from '../services/route-to-driving-locations.service';

@Component({
	selector: 'app-directions-map',
	standalone: true,
	imports: [
		MtxLoaderModule,
		NavBarComponent,
		NgIf,
		OpenLayersMapComponent,
		MatFormFieldModule,
		MatInputModule,
		OpenLayersMapRouteComponent,
		MatIconButton,
		MatIconModule,
		MatFabButton,
		ReactiveFormsModule,
		MatButtonModule,
		MatButtonToggleModule,
		DecimalPipe,
		KeyValuePipe,
		SearchForRouteComponent,
		NgOptimizedImage,
	],
	templateUrl: './directions-map.component.html',
	styleUrl: './directions-map.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [fadeInOut],
})
export class DirectionsMapComponent implements OnChanges {
	@Input() vehicleId!: number;
	gpsDisabled = signal(false);
	selectedStartLocation = new EventEmitter<Coordinate>();
	selectedFinishLocation = new EventEmitter<Coordinate>();
	selectedWaypointLocation = new EventEmitter<Coordinate>();
	protected loading = signal(false);
	protected routesEvents = new EventEmitter<GHRoute[]>();
	protected zoomToRoad = new EventEmitter<unknown>();
	protected routePartEvent = new BehaviorSubject<GHRouteBySpeed | undefined>(undefined);
	protected previewRoute = new BehaviorSubject<number | undefined>(undefined);
	protected routes = signal<GHRoute[]>([]);
	protected lastStep = new BehaviorSubject<boolean>(false);
	private routePartIndex = -1;

	private routeToDrivingLocations = inject(RouteToDrivingLocationsService);
	private location = inject(Location);

	ngOnChanges(): void {
		this.vehicleId = +this.vehicleId;
	}

	protected nextStep(): void {
		this.lastStep.next(true);
		const route = this.routes().at(this.previewRoute.getValue()!)!;
		this.routeToDrivingLocations.reset();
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
