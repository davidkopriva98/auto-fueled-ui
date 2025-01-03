import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	EventEmitter,
	inject,
	Input,
	OnInit,
	Output,
	signal,
	WritableSignal,
} from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFabButton, MatIconButton } from '@angular/material/button';
import { MatFormField, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { Coordinate, toStringXY } from 'ol/coordinate';
import { MapRestApiService } from '../../services/map-rest-api.service';
import { GHRoute } from '../../entities/GHRoute';
import { MatInput } from '@angular/material/input';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fadeInExpand, fadeOutCollapse } from '../../../animations/animations';
import { NominatimGeocode } from '../../entities/NominatimGeocode';
import { TapLocation } from '../../enums/tap-location';
import { NgOptimizedImage } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';

@Component({
    selector: 'app-search-for-route',
    imports: [
        FormsModule,
        MatFabButton,
        MatFormField,
        MatIcon,
        ReactiveFormsModule,
        MatInput,
        MatIconButton,
        MatSuffix,
        NgOptimizedImage,
        MatMenuModule,
    ],
    templateUrl: './search-for-route.component.html',
    styleUrl: './search-for-route.component.scss',
    animations: [fadeInExpand(), fadeOutCollapse()],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SearchForRouteComponent implements OnInit {
	@Input({ required: true }) gpsDisabled!: WritableSignal<boolean>;
	@Input({ required: true }) selectedStartLocation!: EventEmitter<Coordinate>;
	@Input({ required: true }) selectedFinishLocation!: EventEmitter<Coordinate>;
	@Input({ required: true }) selectedWaypointLocation!: EventEmitter<Coordinate | undefined>;

	@Output() routes = new EventEmitter<GHRoute[]>();
	@Output() startGeocodeLocations = new EventEmitter<NominatimGeocode[]>();
	@Output() finishGeocodeLocations = new EventEmitter<NominatimGeocode[]>();
	@Output() waypointGeocodeLocations = new EventEmitter<NominatimGeocode[]>();
	@Output() locationCleared = new EventEmitter<TapLocation>();

	protected gettingLocation = signal(false);
	protected enableWaypoint = signal(false);
	protected form = new FormGroup({
		from: new FormControl<string>('', { nonNullable: true, validators: Validators.required }),
		to: new FormControl<string>('', { nonNullable: true, validators: Validators.required }),
		waypoint: new FormControl<string>('', { nonNullable: true }),
	});
	protected waypointCoordinates?: Coordinate;
	protected readonly TapLocation = TapLocation;
	private mapApi = inject(MapRestApiService);
	private fromCoordinates?: Coordinate;
	private toCoordinates?: Coordinate;
	private destroy = inject(DestroyRef);

	ngOnInit(): void {
		this.selectedStartLocation
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((coord) => this.selectLocationFromMap(coord, TapLocation.START));
		this.selectedFinishLocation
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((coord) => this.selectLocationFromMap(coord, TapLocation.FINISH));
		this.selectedWaypointLocation.pipe(takeUntilDestroyed(this.destroy)).subscribe((coord) => {
			if (coord) {
				this.enableWaypoint.set(true);
				this.selectLocationFromMap(coord, TapLocation.WAY_POINT);
			} else {
				this.enableWaypoint.set(false);
				this.form.controls.waypoint.reset();
				this.waypointCoordinates = undefined;
			}
		});
	}

	searchRoutes(): void {
		if (this.form.value.from !== '' && this.form.value.to !== '') {
			this.mapApi
				.getDirections(this.fromCoordinates!, this.toCoordinates!, this.waypointCoordinates)
				.subscribe((response) => {
					this.routes.emit(response.body ?? []);
				});
		}
	}

	geoSearch(type: TapLocation): void {
		let searchKeyWords: string;
		switch (type) {
			case TapLocation.START:
				searchKeyWords = this.form.value.from!;
				break;
			case TapLocation.FINISH:
				searchKeyWords = this.form.value.to!;
				break;
			case TapLocation.WAY_POINT:
				searchKeyWords = this.form.value.waypoint!;
				break;
		}

		this.mapApi.getGeocode(searchKeyWords).subscribe({
			next: (response) => {
				if (response.ok && response.status === 200) {
					switch (type) {
						case TapLocation.START:
							this.startGeocodeLocations.emit(response.body!);
							break;
						case TapLocation.FINISH:
							this.finishGeocodeLocations.emit(response.body!);
							break;
						case TapLocation.WAY_POINT:
							this.waypointGeocodeLocations.emit(response.body!);
							break;
					}
				}
			},
		});
	}

	selectLocationFromMap(lonLat: Coordinate, type: TapLocation): void {
		this.mapApi.getReverseGeocode(lonLat[1], lonLat[0], 18).subscribe({
			next: (response) => {
				let displayText = toStringXY(lonLat, 6);
				if (response.ok && response.status === 200) {
					displayText = response.body!.displayName;
				}
				switch (type) {
					case TapLocation.START:
						this.form.controls.from.setValue(displayText);
						break;
					case TapLocation.FINISH:
						this.form.controls.to.setValue(displayText);
						break;
					case TapLocation.WAY_POINT:
						this.form.controls.waypoint.setValue(displayText);
						break;
				}
			},
		});
		switch (type) {
			case TapLocation.START:
				this.fromCoordinates = lonLat;
				break;
			case TapLocation.FINISH:
				this.toCoordinates = lonLat;
				break;
			case TapLocation.WAY_POINT:
				this.waypointCoordinates = lonLat;
				break;
		}
	}

	protected getGpsLocation(start: boolean, finish: boolean): void {
		if (navigator.geolocation) {
			this.gettingLocation.set(true);
			this.gpsDisabled.set(false);
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const longitude = position.coords.longitude;
					const latitude = position.coords.latitude;
					const coordinate: Coordinate = [longitude, latitude];

					if (start) {
						this.selectedStartLocation.emit(coordinate);
					} else if (finish) {
						this.selectedFinishLocation.emit(coordinate);
					} else {
						this.selectedWaypointLocation.emit(coordinate);
					}
				},
				(error) => {
					this.gpsDisabled.set(true);
					console.warn('Error geolocation', error);
					//this.snackbar.open('Pridobivanje GPS lokacije ni uspelo.', 'OK');
				},
			);
			this.gettingLocation.set(false);
		} else {
			this.gpsDisabled.set(true);
			this.gettingLocation.set(false);
			console.warn('No support for geolocation');
			//this.snackbar.open('Ni podpore za GPS.', 'OK');
		}
	}
}
