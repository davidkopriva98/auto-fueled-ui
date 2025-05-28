import { Component, effect, inject, input, signal } from '@angular/core';
import { Feature, MapBrowserEvent } from 'ol';
import { Cluster } from 'ol/source';
import VectorSource from 'ol/source/Vector';
import VectorLayer from 'ol/layer/Vector';
import { Point } from 'ol/geom';
import { fromLonLat } from 'ol/proj';
import { Stop } from '../../../entities/stop';
import { Fill, Icon, Stroke, Style, Text } from 'ol/style';
import proj4 from 'proj4';
import CircleStyle from 'ol/style/Circle';
import { boundingExtent } from 'ol/extent';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { Router } from '@angular/router';
import { GenericMap } from '../generic-map';
import { LatLong } from '../../entities/lat-lon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-open-layers-map',
	templateUrl: './open-layers-map.component.html',
	styleUrls: ['./open-layers-map.component.scss'],
	providers: [DateFnsPipe],
	standalone: true,
	imports: [MatProgressSpinner],
})
export class OpenLayersMapComponent extends GenericMap {
	points = input<(LatLong | Stop)[]>([]);
	disableRedirectClick = input<boolean>(false);
	disableClick = input<boolean>(false);

	protected mapPoints = signal<(LatLong | Stop)[]>([]);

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

	constructor() {
		super();
		this.initZoom = 6;

		effect(() => {
			console.debug('Points have changed', this.points().length);
			setTimeout(() => {
				this.zone.runOutsideAngular(() => {
					this.calculateCentre();
					this.initMap();
					this.addPoints();
				});
			});
		});
	}

	protected override calculateCentre(): void {
		this.mapPoints.set([...this.points().filter((location) => location.latitude && location.longitude)]);

		if (this.points.length > 1) {
			const projectedCoordinates = this.mapPoints().map((stop) =>
				proj4(this.fromProjection, this.toProjection, [stop.latitude!, stop.longitude!]),
			);

			const x = projectedCoordinates.map((coord) => coord[0]);
			const y = projectedCoordinates.map((coord) => coord[1]);
			const z = projectedCoordinates.map((coord) => coord[2]);
			const centroid = [
				x.reduce((sum, value) => sum + value, 0) / this.points.length,
				y.reduce((sum, value) => sum + value, 0) / this.points.length,
				z.reduce((sum, value) => sum + value, 0) / this.points.length,
			];
			this.centre = proj4(this.toProjection, this.fromProjection, centroid);
			this.centre = [this.centre[1], this.centre[0], this.centre[2]];
		} else {
			this.centre = [this.mapPoints()[0].longitude!, this.mapPoints()[0].latitude!];
		}
	}

	protected override clickListener = (event: MapBrowserEvent<any>) => {
		// get the clicked pixel
		const pixel = event.pixel;

		//check if a cluster is located at the clicked pixel
		const ourLayers = this.map!.getAllLayers().filter((layer) => layer.getProperties()['id'] != undefined);
		let visibleLayer = ourLayers[0];
		if (ourLayers[1].isVisible()) {
			visibleLayer = ourLayers[1];
		}

		visibleLayer.getFeatures(pixel).then((clickedFeatures) => {
			if (clickedFeatures.length && !this.disableClick()) {
				// Get clustered Coordinates
				const features: Feature[] = clickedFeatures[0].get('features');
				if (features.length > 1) {
					const extent = boundingExtent(features.map((r) => r.getGeometry()!.getExtent()));
					this.map!.getView().fit(extent, { duration: 1000, padding: [50, 50, 50, 50] });
				} else {
					const feature = features[0];
					this.zone.run(() => {
						if (this.disableRedirectClick()) {
							this.snackbar.open(
								`${feature.get('petrolStationBrand')}, ${this.date.transform(
									feature.get('date'),
									'd.M.yy',
								)} ob ${this.date.transform(feature.get('date'), 'HH:mm')}`,
							);
						} else {
							this.snackbar
								.open(
									`${feature.get('petrolStationBrand')}, ${this.date.transform(
										feature.get('date'),
										'd.M.yy',
									)} ob ${this.date.transform(feature.get('date'), 'HH:mm')}`,
									'ODPRI',
								)
								.onAction()
								.subscribe(() => {
									void this.router.navigate([
										'/vehicle',
										feature.get('vehicleId'),
										'fuel',
										feature.get('consumptionId'),
									]);
								});
						}
					});
				}
			}
		});
	};

	private addPoints(): void {
		const features: Feature[] = [];
		let iconStyle: Style;

		let pointsAreStops = false;
		for (const location of this.mapPoints()) {
			let feature: Feature<Point>;
			if ((<Stop>location)?.id) {
				pointsAreStops = true;
				const stop = <Stop>location;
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
					geometry: new Point(fromLonLat([location.longitude!, location.latitude!])),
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
		} else {
			iconStyle = new Style({
				image: new Icon({
					src: '/assets/icons/target.png',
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

		const clusterLayer = new VectorLayer({
			source: clusterSource,
			maxZoom: 16,
			properties: { id: 'clusters' },
			style: (feature) => {
				const size = feature.get('features').length;
				if (size === 1) {
					// individual feature style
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

		const notClusterLayer = new VectorLayer({
			source: markerSource,
			minZoom: 16,
			style: iconStyle,
			properties: { id: 'notClusters' },
		});
		this.map!.addLayer(clusterLayer);
		this.map!.addLayer(notClusterLayer);

		this.map!.getView().fit(markerSource.getExtent()!, { maxZoom: 10 });
	}
}
