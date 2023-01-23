import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
	selector: 'app-input-location',
	templateUrl: './input-location.component.html',
	styleUrls: ['./input-location.component.scss'],
})
export class InputLocationComponent {
	@Input() latitudeFormControl?: FormControl<number | null>;
	@Input() longitudeFormControl?: FormControl<number | null>;
	@Input() locationFormControl?: FormControl<string | null>;

	@Output() gpsDisabled = new EventEmitter<boolean>();

	protected isGpsDisabled = false;

	getLocation(): void {
		if (navigator.geolocation) {
			this.gpsDisabled.emit(false);
			this.isGpsDisabled = false;
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const longitude = position.coords.longitude;
					const latitude = position.coords.latitude;
					this.latitudeFormControl!.setValue(latitude);
					this.longitudeFormControl!.setValue(longitude);
				},
				(error) => {
					this.gpsDisabled.emit(true);
					this.isGpsDisabled = true;
					console.warn('Error geolocation', error);
				}
			);
		} else {
			this.gpsDisabled.emit(true);
			this.isGpsDisabled = true;
			console.warn('No support for geolocation');
		}
	}
}
