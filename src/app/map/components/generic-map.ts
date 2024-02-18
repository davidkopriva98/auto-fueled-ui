import { Feature, Map, MapBrowserEvent, View } from 'ol';
import { inject, NgZone, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Icon, Style } from 'ol/style';
import VectorSource from 'ol/source/Vector';
import { Geometry } from 'ol/geom';
import TileLayer from 'ol/layer/Tile';
import { OSM } from 'ol/source';
import { fromLonLat } from 'ol/proj';
import VectorLayer from 'ol/layer/Vector';
import BaseLayer from 'ol/layer/Base';

export class GenericMap {
	gpsDisabled = signal(false);
	protected map?: Map;
	protected centre = [14.5286193, 46.0432608];
	protected initZoom = 10;
	protected zone = inject(NgZone);
	protected snackbar = inject(MatSnackBar);
	protected targetIconStyle = new Style({
		image: new Icon({
			scale: 0.85,
			anchor: [0.5, 0.5],
			anchorXUnits: 'fraction',
			anchorYUnits: 'fraction',
			src: '/assets/icons/target.png',
		}),
	});
	protected iconVectorSource?: VectorSource<Feature<Geometry>>;
	protected initLayers: BaseLayer[] = [
		new TileLayer({
			source: new OSM(),
		}),
	];

	protected calculateCentre(): void {
		if (navigator.geolocation) {
			this.gpsDisabled.set(false);
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const longitude = position.coords.longitude;
					const latitude = position.coords.latitude;
					this.centre = [longitude, latitude];
					this.initMap();
				},
				(error) => {
					this.gpsDisabled.set(true);
					console.warn('Error geolocation', error);
					this.snackbar.open('Pridobivanje GPS lokacije ni uspelo.', 'OK');
					this.initMap();
				},
				{ timeout: 5000 },
			);
		} else {
			this.gpsDisabled.set(true);
			console.warn('No support for geolocation');
			this.snackbar.open('Ni podpore za GPS.', 'OK');
			this.initMap();
		}
	}

	protected clickListener = (event: MapBrowserEvent<any>) => {};

	protected initMap(): void {
		this.iconVectorSource = new VectorSource();
		this.initLayers.push(new VectorLayer({ source: this.iconVectorSource! }));

		this.map = new Map({
			target: 'olm',
			layers: [...this.initLayers],
			view: new View({
				center: fromLonLat(this.centre),
				zoom: this.initZoom,
			}),
		});
		this.addOnClickEventListener();
	}

	private addOnClickEventListener(): void {
		this.map?.on('singleclick', this.clickListener);
	}
}
