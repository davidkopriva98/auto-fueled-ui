import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { NgOptimizedImage } from '@angular/common';
import { fadeInOut } from '../../../animations/animations';
import { NominatimGeocode } from '../../entities/NominatimGeocode';
import { BehaviorSubject } from 'rxjs';
import { getCircleColour } from '../../helpers/circle-colour';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';

@Component({
	selector: 'app-geocode-select',
	standalone: true,
	imports: [MatButton, MatIcon, MatIconButton, NgOptimizedImage, MatButtonToggleGroup, MatButtonToggle],
	templateUrl: './geocode-select.component.html',
	styleUrl: './geocode-select.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [fadeInOut],
})
export class GeocodeSelectComponent {
	@Input({ required: true }) geoSearchLocations!: BehaviorSubject<NominatimGeocode[]>;
	@Output() selectedLocation = new EventEmitter<NominatimGeocode>();
	protected tempSelectedLocation?: NominatimGeocode;
	protected readonly getCircleColour = getCircleColour;
}
