import { NgOptimizedImage } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, output } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Feature, MapBrowserEvent } from 'ol';
import { toStringXY } from 'ol/coordinate';
import { Point } from 'ol/geom';
import { fromLonLat, toLonLat } from 'ol/proj';

import { GenericMap } from '../generic-map';

@Component({
	selector: 'app-open-layers-map-select',
	imports: [NgOptimizedImage, MatProgressSpinner],
	templateUrl: './open-layers-map-select.component.html',
	styleUrl: './open-layers-map-select.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OpenLayersMapSelectComponent extends GenericMap implements AfterViewInit {
	selectedLatLon = output<[string, string]>();

	private targetIconFeature?: Feature<Point>;

	constructor() {
		super();
	}

	ngAfterViewInit(): void {
		setTimeout(() => {
			this.zone.runOutsideAngular(() => {
				this.calculateCentre();
			});
		});
	}

	protected override clickListener = (event: MapBrowserEvent<UIEvent>) => {
		const clickedCoordinate = toLonLat(event.coordinate);

		if (this.targetIconFeature) {
			this.iconVectorSource?.removeFeature(this.targetIconFeature);
		}

		this.targetIconFeature = new Feature({
			geometry: new Point(fromLonLat(clickedCoordinate)),
		});
		this.targetIconFeature.setStyle(this.targetIconStyle);
		this.iconVectorSource?.addFeature(this.targetIconFeature);

		const splitXY = toStringXY(clickedCoordinate, 6).split(',');
		this.selectedLatLon.emit([splitXY[0], splitXY[1]]);
	};
}
