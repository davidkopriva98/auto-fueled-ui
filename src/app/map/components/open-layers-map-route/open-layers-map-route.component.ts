import {
	AfterViewInit,
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	EventEmitter,
	inject,
	Input,
	Output,
	WritableSignal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Feature, MapBrowserEvent } from 'ol';
import { Coordinate, toStringXY } from 'ol/coordinate';
import { createEmpty, extend } from 'ol/extent';
import { Geometry, LineString, Point } from 'ol/geom';
import VectorLayer from 'ol/layer/Vector';
import { fromLonLat, toLonLat } from 'ol/proj';
import VectorSource from 'ol/source/Vector';
import { Fill, Icon, Stroke, Style } from 'ol/style';
import CircleStyle from 'ol/style/Circle';
import { BehaviorSubject, take } from 'rxjs';

import { GHRoute, GHRouteBySpeed } from '../../entities/GHRoute';
import { NominatimGeocode } from '../../entities/NominatimGeocode';
import { getCircleColour } from '../../helpers/circle-colour';
import { GenericMap } from '../generic-map';
import { RoutingPointBottomSheetComponent } from '../routing-point-bottom-sheet/routing-point-bottom-sheet.component';

@Component({
	selector: 'app-open-layers-map-route',
	imports: [MatProgressSpinner],
	templateUrl: './open-layers-map-route.component.html',
	styleUrl: './open-layers-map-route.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OpenLayersMapRouteComponent extends GenericMap implements AfterViewInit {
	@Input({ required: true }) override gpsDisabled!: WritableSignal<boolean>;
	@Input({ required: true }) routesEvents!: EventEmitter<GHRoute[]>;
	@Input({ required: true }) zoomToRoad!: EventEmitter<unknown>;
	@Input({ required: true }) routePartEvent!: BehaviorSubject<GHRouteBySpeed | undefined>;
	@Input({ required: true }) previewRoute!: BehaviorSubject<number | undefined>;
	@Input({ required: true }) lastStep!: BehaviorSubject<boolean>;
	@Input({ required: true }) displayStartMarker!: EventEmitter<Coordinate>;
	@Input({ required: true }) displayFinishMarker!: EventEmitter<Coordinate>;
	@Input({ required: true }) displayWaypointMarker!: EventEmitter<Coordinate | undefined>;
	@Input({ required: true }) geoSearchLocations!: BehaviorSubject<NominatimGeocode[]>;
	@Output() selectedStartLocation = new EventEmitter<Coordinate>();
	@Output() selectedFinishLocation = new EventEmitter<Coordinate>();
	@Output() selectedWaypointLocation = new EventEmitter<Coordinate>();

	private routeLineStyles: VectorLayer<VectorSource<Feature<Geometry>>>[] = [];
	private mapLayers: VectorLayer<VectorSource<Feature<Geometry>>>[] = [];
	private bottomSheet = inject(MatBottomSheet);
	private destroy = inject(DestroyRef);
	private routePartVector?: VectorSource<Feature<Geometry>>;

	private startIconStyle = new Style({
		image: new Icon({
			scale: 0.75,
			anchor: [0.5, 1],
			anchorXUnits: 'fraction',
			anchorYUnits: 'fraction',
			src: '/assets/icons/location-pin-green.png',
		}),
	});

	private finishIconStyle = new Style({
		image: new Icon({
			scale: 0.75,
			anchor: [0.5, 1],
			anchorXUnits: 'fraction',
			anchorYUnits: 'fraction',
			src: '/assets/icons/location-pin-red.png',
		}),
	});

	private waypointIconStyle = new Style({
		image: new Icon({
			scale: 0.75,
			anchor: [0.5, 1],
			anchorXUnits: 'fraction',
			anchorYUnits: 'fraction',
			src: '/assets/icons/location-pin-blue.png',
		}),
	});
	private startIconFeature?: Feature<Point>;
	private finishIconFeature?: Feature<Point>;
	private waypointIconFeature?: Feature<Point>;
	private selectLocationVectorSource?: VectorSource<Feature<Geometry>>;

	ngAfterViewInit(): void {
		setTimeout(() => {
			this.zone.runOutsideAngular(() => {
				this.calculateCentre();
			});
		});
		this.previewRoute.pipe(takeUntilDestroyed(this.destroy)).subscribe((selected) => {
			const selectIndex = selected ?? -1;
			this.routeLineStyles.forEach((value, index) => {
				value.setVisible(index === selectIndex);
			});
		});
		this.lastStep.pipe(takeUntilDestroyed(this.destroy)).subscribe((last) => {
			if (last) {
				this.removeLayers();
				this.map?.un('singleclick', this.clickListener);
			}
		});
		this.zoomToRoad.pipe(takeUntilDestroyed(this.destroy)).subscribe(() => {
			this.map?.getView().fit(this.routePartVector!.getExtent());
		});
		this.displayStartMarker.pipe(takeUntilDestroyed(this.destroy)).subscribe((coords) => {
			if (this.startIconFeature) {
				this.iconVectorSource?.removeFeature(this.startIconFeature);
				this.startIconFeature = undefined;
			}

			this.startIconFeature = new Feature({
				geometry: new Point(fromLonLat(coords)),
			});
			this.startIconFeature.setStyle(this.startIconStyle);
			this.iconVectorSource?.addFeature(this.startIconFeature);
		});
		this.displayFinishMarker.pipe(takeUntilDestroyed(this.destroy)).subscribe((coords) => {
			if (this.finishIconFeature) {
				this.iconVectorSource?.removeFeature(this.finishIconFeature);
				this.finishIconFeature = undefined;
			}

			this.finishIconFeature = new Feature({
				geometry: new Point(fromLonLat(coords)),
			});
			this.finishIconFeature.setStyle(this.finishIconStyle);
			this.iconVectorSource?.addFeature(this.finishIconFeature);
		});
		this.displayWaypointMarker.pipe(takeUntilDestroyed(this.destroy)).subscribe((coords) => {
			if (this.waypointIconFeature) {
				this.iconVectorSource?.removeFeature(this.waypointIconFeature);
				this.waypointIconFeature = undefined;
			}

			if (coords) {
				this.waypointIconFeature = new Feature({
					geometry: new Point(fromLonLat(coords)),
				});
				this.waypointIconFeature.setStyle(this.waypointIconStyle);
				this.iconVectorSource?.addFeature(this.waypointIconFeature);
			}
		});
		this.geoSearchLocations.pipe(takeUntilDestroyed(this.destroy)).subscribe((locations) => {
			this.selectLocationVectorSource
				?.getFeatures()
				.forEach((feature) => this.selectLocationVectorSource?.removeFeature(feature));

			locations.forEach((location, index) => {
				const feature = new Feature({
					geometry: new Point(fromLonLat([+location.lon, +location.lat])),
				});
				const colours = getCircleColour(index);
				feature.setStyle(
					new Style({
						image: new CircleStyle({
							radius: 10,
							fill: new Fill({ color: colours[0] }),
							stroke: new Stroke({ color: colours[1], width: 1 }),
						}),
					}),
				);
				this.selectLocationVectorSource?.addFeature(feature);
			});

			if (locations.length > 0) {
				this.map?.getView().fit(this.selectLocationVectorSource!.getExtent(), { maxZoom: 14 });
			}
		});
	}

	protected override clickListener = (event: MapBrowserEvent<UIEvent>) => {
		const clickedCoordinate = toLonLat(event.coordinate);

		const targetIconFeature = new Feature({
			geometry: new Point(fromLonLat(clickedCoordinate)),
		});
		targetIconFeature.setStyle(this.targetIconStyle);
		this.iconVectorSource?.addFeature(targetIconFeature);

		const formattedCoordinate = toStringXY(clickedCoordinate, 6).split(',');

		this.zone.run(() => {
			this.bottomSheet
				.open(RoutingPointBottomSheetComponent, {
					data: { lat: formattedCoordinate[1], lon: formattedCoordinate[0] },
					restoreFocus: false,
					disableClose: false,
					panelClass: 'curved-sheet',
				})
				.afterDismissed()
				.pipe(take(1))
				.subscribe((data: { start: boolean; finish: boolean }) => {
					this.iconVectorSource?.removeFeature(targetIconFeature);
					if (data && data.start) {
						this.selectedStartLocation.emit(clickedCoordinate);
					} else if (data && data.finish) {
						this.selectedFinishLocation.emit(clickedCoordinate);
					} else if (data) {
						this.selectedWaypointLocation.emit(clickedCoordinate);
					}
				});
		});
	};

	protected override initMap(): void {
		this.selectLocationVectorSource = new VectorSource();
		this.initLayers.push(new VectorLayer({ source: this.selectLocationVectorSource }));

		super.initMap();

		this.routesEvents.pipe(takeUntilDestroyed(this.destroy)).subscribe((routesDetails) => {
			this.removeLayers();
			this.routeLineStyles = [];
			const sources: VectorSource<Feature<Geometry>>[] = [];
			routesDetails.forEach((routesDetails) => {
				if (this.lastStep.getValue()) {
					//FIXME ??
				} else {
					sources.push(this.createRoutePreviewVectors(routesDetails));
				}
			});
			const newExtent = createEmpty();

			sources.forEach((layer) => {
				extend(newExtent, layer.getExtent());
			});

			this.map?.getView().fit(newExtent);
		});
		this.routePartEvent.pipe(takeUntilDestroyed(this.destroy)).subscribe((part) => {
			if (part) {
				this.removeLayers();

				this.routePartVector = new VectorSource();
				const vectorLayer = new VectorLayer({
					source: this.routePartVector,
					style: {
						'stroke-width': 4,
						'stroke-color': '#c2169a',
					},
				});

				this.routeLineStyles.push(vectorLayer);
				this.map!.addLayer(vectorLayer);
				const points = part.points!.map((value) => {
					const coord: Coordinate = Array.of(value.lon, value.lat);
					return fromLonLat(coord);
				});
				const lineString = new LineString(points);
				const lineFeature = new Feature({
					geometry: lineString,
				});
				this.routePartVector.addFeature(lineFeature);

				this.mapLayers.push(vectorLayer);
			}
		});
	}

	private createRoutePreviewVectors(route: GHRoute): VectorSource<Feature<Geometry>> {
		const vectorBackgroundSource = new VectorSource();
		const vectorBackgroundLayer = new VectorLayer({
			source: vectorBackgroundSource,
			style: {
				'stroke-width': 3,
				'stroke-color': 'rgba(93,93,93,0.7)',
			},
		});

		const vectorSelectedSource = new VectorSource();
		const vectorSelectedLayer = new VectorLayer({
			source: vectorSelectedSource,
			style: {
				'stroke-width': 4,
				'stroke-color': '#5800ff',
			},
		});
		vectorSelectedLayer.setVisible(false);

		this.routeLineStyles.push(vectorSelectedLayer);
		this.map!.addLayer(vectorBackgroundLayer);
		this.map!.addLayer(vectorSelectedLayer);
		const points = route.points.map((value) => {
			const coord: Coordinate = Array.of(value.lon, value.lat);
			return fromLonLat(coord);
		});
		const lineString = new LineString(points);
		const lineFeature = new Feature({
			geometry: lineString,
		});
		vectorBackgroundSource.addFeature(lineFeature);
		vectorSelectedSource.addFeature(lineFeature);

		this.mapLayers.push(vectorSelectedLayer);
		this.mapLayers.push(vectorBackgroundLayer);
		return vectorBackgroundSource;
	}

	private removeLayers(): void {
		this.routeLineStyles = [];
		this.mapLayers.forEach((layer) => {
			this.map?.removeLayer(layer);
		});
		this.mapLayers = [];
	}
}
