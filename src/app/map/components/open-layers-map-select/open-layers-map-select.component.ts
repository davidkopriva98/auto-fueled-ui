import { AfterViewInit, ChangeDetectionStrategy, Component, output } from '@angular/core';
import { Feature, MapBrowserEvent } from 'ol';
import { fromLonLat, toLonLat } from 'ol/proj';
import { Point } from 'ol/geom';
import { toStringXY } from 'ol/coordinate';
import { GenericMap } from '../generic-map';
import { NgOptimizedImage } from '@angular/common';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-open-layers-map-select',
	imports: [NgOptimizedImage, MatProgressSpinner],
	templateUrl: './open-layers-map-select.component.html',
	styleUrl: './open-layers-map-select.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OpenLayersMapSelectComponent extends GenericMap implements AfterViewInit {
	selectedLatLon = output<string[]>();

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

	protected override clickListener = (event: MapBrowserEvent<any>) => {
		const clickedCoordinate = toLonLat(event.coordinate);

		if (this.targetIconFeature) {
			this.iconVectorSource?.removeFeature(this.targetIconFeature);
		}

		this.targetIconFeature = new Feature({
			geometry: new Point(fromLonLat(clickedCoordinate)),
		});
		this.targetIconFeature!.setStyle(this.targetIconStyle);
		this.iconVectorSource?.addFeature(this.targetIconFeature!);

		this.selectedLatLon.emit(toStringXY(clickedCoordinate, 6).split(','));
	};
}
