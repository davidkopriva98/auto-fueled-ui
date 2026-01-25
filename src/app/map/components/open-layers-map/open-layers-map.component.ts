import {
	afterRenderEffect,
	booleanAttribute,
	Component,
	effect,
	inject,
	input,
	numberAttribute,
	output,
	untracked,
} from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { Feature, MapBrowserEvent } from 'ol';
import { toStringXY } from 'ol/coordinate';
import { boundingExtent } from 'ol/extent';
import { Geometry, LineString, Point } from 'ol/geom';
import VectorLayer from 'ol/layer/Vector';
import { fromLonLat, toLonLat } from 'ol/proj';
import { Cluster } from 'ol/source';
import VectorSource from 'ol/source/Vector';
import { Fill, Icon, Stroke, Style, Text } from 'ol/style';
import CircleStyle from 'ol/style/Circle';
import proj4 from 'proj4';

import { Stop } from '../../../entities/stop';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { GhRoute } from '../../entities/gh-route';
import { LatLong } from '../../entities/lat-lon';
import { GenericMap } from '../generic-map';

@Component({
	selector: 'app-open-layers-map',
	templateUrl: './open-layers-map.component.html',
	styleUrls: ['./open-layers-map.component.scss'],
	providers: [DateFnsPipe],
	standalone: true,
	imports: [MatProgressSpinner],
})
export class OpenLayersMapComponent extends GenericMap {
	readonly points = input<(LatLong | Stop)[]>([]);
	readonly enableExistingPointClick = input(false, { transform: booleanAttribute });
	readonly enableNewPointClick = input(false, { transform: booleanAttribute });
	readonly zoomToPoints = input(false, { transform: booleanAttribute });
	readonly zoomToRoutes = input(false, { transform: booleanAttribute });
	readonly routes = input<GhRoute[]>([]);
	readonly selectedRoutes = input<GhRoute[]>();
	readonly routeZoomMaxZoom = input(10, { transform: numberAttribute });

	readonly clickedPoint = output<LatLong | Stop>();

	private readonly fromProjection = 'EPSG:4326';
	private readonly toProjection = 'EPSG:3857';

	private outerCircleFill = new Fill({
		color: 'rgba(103,58,183,0.3)',
	});
	private innerCircleFill = new Fill({
		color: 'rgb(87,75,192)',
	});
	private textFill = new Fill({
		color: '#fff',
	});
	private textStroke = new Stroke({
		color: 'rgba(0, 0, 0, 0.6)',
		width: 3,
	});
	private innerCircle = new CircleStyle({
		radius: 14,
		fill: this.innerCircleFill,
	});
	private outerCircle = new CircleStyle({
		radius: 20,
		fill: this.outerCircleFill,
	});

	private date = inject(DateFnsPipe);
	private router = inject(Router);
	private notClusterLayer?: VectorLayer<VectorSource<Feature<Geometry>>>;
	private clusterLayer?: VectorLayer<VectorSource<Feature<Geometry>>>;
	private routeLayers: VectorLayer<VectorSource<Feature<Geometry>>>[] = [];

	constructor() {
		super();
		this.initZoom = 6;

		afterRenderEffect(() => {
			untracked(() => {
				this.zone.runOutsideAngular(() => {
					this.calculateCentre();
					this.initMap();
				});
			});
		});

		effect(() => {
			if (this.mapLoaded()) {
				this.displayPoints();
			}
		});

		effect(() => {
			if (this.mapLoaded()) {
				this.displayRoutes();
			}
		});

		effect(() => {
			console.debug('Selected route changed:', this.selectedRoutes()?.length);
			this.routeLayers.forEach((layer) => {
				this.map!.removeLayer(layer);
				layer.setStyle(
					this.createPathStyle(
						this.selectedRoutes()?.findIndex((r) => r.id === (layer.get('route')! as GhRoute).id) !== -1,
					),
				);
				this.map!.addLayer(layer);
			});
		});
	}

	protected override calculateCentre(): void {
		if (this.points() && this.points().length > 1) {
			const projectedCoordinates = this.points().map((stop) =>
				proj4(this.fromProjection, this.toProjection, [stop.latitude!, stop.longitude!]),
			);

			const x = projectedCoordinates.map((coord) => coord[0]);
			const y = projectedCoordinates.map((coord) => coord[1]);
			const z = projectedCoordinates.map((coord) => coord[2]);
			const centroid = [
				x.reduce((sum, value) => sum + value, 0) / this.points().length,
				y.reduce((sum, value) => sum + value, 0) / this.points().length,
				z.reduce((sum, value) => sum + value, 0) / this.points().length,
			];
			this.centre = proj4(this.toProjection, this.fromProjection, centroid);
			this.centre = [this.centre[1], this.centre[0], this.centre[2]];
		} else {
			if (navigator.geolocation) {
				this.gpsDisabled.set(false);
				navigator.geolocation.getCurrentPosition(
					(position) => {
						const longitude = position.coords.longitude;
						const latitude = position.coords.latitude;
						this.centre = [longitude, latitude];
					},
					(error) => {
						this.gpsDisabled.set(true);
						console.warn('Error geolocation', error);
						this.snackbar.open('Pridobivanje GPS lokacije ni uspelo.', 'OK');
					},
					{ timeout: 5000 },
				);
			} else {
				this.gpsDisabled.set(true);
				console.warn('No support for geolocation');
				this.snackbar.open('Ni podpore za GPS.', 'OK');
			}
		}
	}

	protected override clickListener = (event: MapBrowserEvent<MouseEvent>) => {
		const pixel = event.pixel;
		const features = this.map!.getFeaturesAtPixel(pixel, {
			layerFilter: (layer) => {
				const id = layer.get('id') as string;
				return id === 'clusters' || id === 'notClusters';
			},
		});

		if (features.length > 0) {
			console.log('Clicked on existing point');
			if (this.enableExistingPointClick()) {
				const feature = features[0] as Feature;
				const properties = feature.getProperties();
				const clusterFeatures = properties['features'] as Feature[];

				if (clusterFeatures) {
					// Cluster layer
					if (clusterFeatures.length > 1) {
						const extent = boundingExtent(clusterFeatures.map((r) => r.getGeometry()!.getExtent()));
						this.map!.getView().fit(extent, { duration: 1000, padding: [50, 50, 50, 50] });
					} else {
						this.handlePointClick(clusterFeatures[0]);
					}
				} else {
					// Not cluster layer (individual feature)
					this.handlePointClick(feature);
				}
			}
		} else {
			const clickedCoordinate = toLonLat(event.coordinate);
			console.log('Clicked on empty part', clickedCoordinate);
			if (this.enableNewPointClick()) {
				const splitXY = toStringXY(clickedCoordinate, 6).split(',');
				this.clickedPoint.emit({ latitude: +splitXY[1], longitude: +splitXY[0] });
			}
		}
	};

	protected override displayPoints(): void {
		if (this.clusterLayer) {
			this.map!.removeLayer(this.clusterLayer);
		}
		if (this.notClusterLayer) {
			this.map!.removeLayer(this.notClusterLayer);
		}
		if (this.points().length > 0) {
			const features: Feature[] = [];
			let iconStyle: Style;

			let pointsAreStops = false;
			for (const point of this.points()) {
				let feature: Feature<Point>;
				if ((point as Stop)?.id) {
					pointsAreStops = true;
					const stop = point as Stop;
					//Is stop
					feature = new Feature({
						consumptionId: stop.partOfConsumptionId,
						vehicleId: stop?.vehicleId,
						petrolStationBrand: stop.petrolStationDto?.brand ?? 'Ni podatka',
						date: stop?.date,
						geometry: new Point(fromLonLat([stop.longitude!, stop.latitude!])),
					});
				} else {
					//is normal point
					feature = new Feature({
						geometry: new Point(fromLonLat([point.longitude!, point.latitude!])),
						iconPath: point.iconPath,
						iconColour: point.iconColour,
					});
				}
				// Not working because is set in cluster
				// feature.setStyle(iconStyle);
				features.push(feature);
			}

			if (pointsAreStops) {
				iconStyle = new Style({
					image: new Icon({
						src: '/assets/icons/marker.png',
						scale: 0.5,
					}),
				});
			}

			const markerSource = new VectorSource();
			markerSource.addFeatures(features);

			const clusterSource = new Cluster({
				distance: 25,
				source: markerSource,
			});

			this.clusterLayer = new VectorLayer({
				source: clusterSource,
				maxZoom: 16,
				properties: { id: 'clusters' },
				style: (feature) => {
					const size = (feature.get('features') as Feature[]).length;
					if (size === 1) {
						// individual feature style
						const originalFeature = (feature.get('features') as Feature[])[0];
						const iconPath = originalFeature.get('iconPath') as string;
						if (iconPath) {
							return new Style({
								image: new Icon({
									src: iconPath,
									color: originalFeature.get('iconColour') as string,
									scale: 0.3,
									anchor: [0.5, 0.45],
								}),
							});
						}
						return iconStyle;
					} else {
						// cluster style
						return [
							new Style({
								image: this.outerCircle,
							}),
							new Style({
								image: this.innerCircle,
								text: new Text({
									text: size.toString(),
									fill: this.textFill,
									stroke: this.textStroke,
									scale: 1.15,
								}),
							}),
						];
					}
				},
			});

			this.notClusterLayer = new VectorLayer({
				source: markerSource,
				minZoom: 16,
				style: (feature) => {
					const iconPath = feature.get('iconPath') as string;
					if (iconPath) {
						return new Style({
							image: new Icon({
								src: iconPath,
								color: feature.get('iconColour') as string,
								scale: 0.3,
								anchor: [0.5, 0.45],
							}),
						});
					}
					return iconStyle;
				},
				properties: { id: 'notClusters' },
			});
			this.map!.addLayer(this.clusterLayer);
			this.map!.addLayer(this.notClusterLayer);

			if (this.zoomToPoints()) {
				this.map!.getView().fit(markerSource.getExtent(), { maxZoom: 10 });
			}
		}
	}

	private handlePointClick(feature: Feature) {
		const properties = feature.getProperties();
		this.zone.run(() => {
			this.snackbar
				.open(
					`${properties['petrolStationBrand']}, ${this.date.transform(
						properties['date'] as Date,
						'd.M.yy',
					)} ob ${this.date.transform(properties['date'] as Date, 'HH:mm')}`,
					'ODPRI',
				)
				.onAction()
				.subscribe(() => {
					void this.router.navigate(['/vehicle', properties['vehicleId'], 'fuel', properties['consumptionId']]);
				});
		});
	}

	private createPathStyle(selected: boolean): Style {
		return new Style({
			stroke: new Stroke({
				color: selected ? '#964900' : 'rgba(150,73,0,0.45)',
				width: 7,
			}),
		});
	}

	private displayRoutes(): void {
		// Remove existing route layers
		for (const layer of this.routeLayers) {
			this.map!.removeLayer(layer);
		}
		this.routeLayers = [];

		const filteredRoutes = this.routes().filter((route) => route.points.length > 2);

		if (filteredRoutes.length > 0) {
			for (const route of filteredRoutes) {
				const coordinates = route.points.map((point) => fromLonLat([point.lon, point.lat]));
				const feature = new Feature({
					geometry: new LineString(coordinates),
				});

				const vectorSource = new VectorSource({
					features: [feature],
				});

				const vectorLayer = new VectorLayer({
					properties: { route: route },
					source: vectorSource,
					style: this.createPathStyle(false),
				});

				this.map!.addLayer(vectorLayer);
				this.routeLayers.push(vectorLayer);
			}

			if (this.zoomToRoutes() && this.routeLayers[0]) {
				let allRoutesExtent = this.routeLayers[0].getSource()!.getExtent();
				for (let i = 1; i < this.routeLayers.length; i++) {
					allRoutesExtent = boundingExtent([allRoutesExtent, this.routeLayers[i].getSource()!.getExtent()]);
				}
				this.map!.getView().fit(allRoutesExtent, { maxZoom: this.routeZoomMaxZoom() });
			}
		}
	}
}
