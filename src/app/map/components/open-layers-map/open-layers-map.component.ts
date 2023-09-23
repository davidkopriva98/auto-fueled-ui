import { Component, Input, NgZone, OnChanges, SimpleChanges } from '@angular/core';
import { Feature, Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import { Cluster, OSM } from 'ol/source';
import VectorSource from 'ol/source/Vector';
import VectorLayer from 'ol/layer/Vector';
import { Point } from 'ol/geom';
import { fromLonLat } from 'ol/proj';
import { Stop } from '../../../entities/stop';
import { Fill, Icon, Stroke, Style, Text } from 'ol/style';
import proj4 from 'proj4';
import CircleStyle from 'ol/style/Circle';
import { boundingExtent } from 'ol/extent';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { Router } from '@angular/router';

@Component({
	selector: 'app-open-layers-map',
	templateUrl: './open-layers-map.component.html',
	styleUrls: ['./open-layers-map.component.scss'],
	providers: [DateFnsPipe],
	standalone: true,
})
export class OpenLayersMapComponent implements OnChanges {
	@Input() stops: Stop[] = [];
	@Input() disableOpenLink: 'true' | 'false' = 'false';

	private map?: Map;
	private centre = [0.0, 0.0];

	private clusterLayer?: VectorLayer<Cluster>;

	private readonly fromProjection = 'EPSG:4326';
	private readonly toProjection = 'EPSG:3857';

	private outerCircleFill = new Fill({
		color: 'rgba(255, 153, 102, 0.3)',
	});
	private innerCircleFill = new Fill({
		color: 'rgba(255, 165, 0, 0.7)',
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

	constructor(
		private snackbar: MatSnackBar,
		private ngZone: NgZone,
		private date: DateFnsPipe,
		private router: Router
	) {}

	ngOnChanges(changes: SimpleChanges) {
		if (changes['stops']) {
			setTimeout(() => {
				this.ngZone.runOutsideAngular(() => {
					this.calculateCentre();
					this.initMap();
					this.addPoints();
					this.addOnClickEventListener();
				});
			});
		}
	}

	private initMap(): void {
		this.map = new Map({
			target: 'olm',
			layers: [
				new TileLayer({
					source: new OSM(),
				}),
			],
			view: new View({
				center: fromLonLat(this.centre),
				zoom: 6,
			}),
		});
	}

	private calculateCentre(): void {
		this.stops = this.stops.filter((stop) => stop.latitude && stop.longitude);

		if (this.stops.length > 1) {
			const projectedCoordinates = this.stops!.map((stop) =>
				proj4(this.fromProjection, this.toProjection, [stop.latitude!, stop.longitude!])
			);

			const x = projectedCoordinates.map((coord) => coord[0]);
			const y = projectedCoordinates.map((coord) => coord[1]);
			const z = projectedCoordinates.map((coord) => coord[2]);
			const centroid = [
				x.reduce((sum, value) => sum + value, 0) / this.stops.length,
				y.reduce((sum, value) => sum + value, 0) / this.stops.length,
				z.reduce((sum, value) => sum + value, 0) / this.stops.length,
			];
			this.centre = proj4(this.toProjection, this.fromProjection, centroid);
			this.centre = [this.centre[1], this.centre[0], this.centre[2]];
		} else {
			this.centre = [this.stops[0].longitude!, this.stops[0].latitude!];
		}
	}

	private addPoints(): void {
		const features: Feature[] = [];
		const iconStyle = new Style({
			image: new Icon({
				src: '/assets/icons/marker.png',
				scale: 0.5,
			}),
		});
		this.stops.forEach((stop) => {
			const feature = new Feature({
				consumptionId: stop.partOfConsumptionId,
				vehicleId: stop.vehicleId,
				petrolStationBrand: stop.petrolStationDto?.brand ?? 'Ni podatka',
				date: stop.date,
				geometry: new Point(fromLonLat([stop.longitude!, stop.latitude!])),
			});
			// Not working because is set in cluster
			// feature.setStyle(iconStyle);
			features.push(feature);
		});

		const markerSource = new VectorSource({
			features: features,
		});

		const clusterSource = new Cluster({
			distance: 25,
			source: markerSource,
		});

		this.clusterLayer = new VectorLayer({
			source: clusterSource,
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
							}),
						}),
					];
				}
			},
		});
		this.map!.addLayer(this.clusterLayer);
	}

	private addOnClickEventListener(): void {
		this.map?.on('click', (event) => {
			// get the clicked pixel
			const pixel = event.pixel;

			//check if a cluster is located at the clicked pixel
			this.clusterLayer?.getFeatures(pixel).then((clickedFeatures) => {
				if (clickedFeatures.length) {
					// Get clustered Coordinates
					const features: Feature[] = clickedFeatures[0].get('features');
					if (features.length > 1) {
						const extent = boundingExtent(features.map((r) => r.getGeometry()!.getExtent()));
						this.map!.getView().fit(extent, { duration: 1000, padding: [50, 50, 50, 50] });
					} else {
						const feature = features[0];
						this.ngZone.run(() => {
							if (this.disableOpenLink === 'true') {
								this.snackbar.open(
									`${feature.get('petrolStationBrand')}, ${this.date.transform(
										feature.get('date'),
										'd.M.yy'
									)} ob ${this.date.transform(feature.get('date'), 'HH:mm')}`
								);
							} else {
								this.snackbar
									.open(
										`${feature.get('petrolStationBrand')}, ${this.date.transform(
											feature.get('date'),
											'd.M.yy'
										)} ob ${this.date.transform(feature.get('date'), 'HH:mm')}`,
										'ODPRI'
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
		});
	}
}
