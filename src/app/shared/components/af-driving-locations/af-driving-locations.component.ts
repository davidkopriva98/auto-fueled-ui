import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { RouteForm } from '../../../routes/entities/route-form';
import { DrivingLocation } from '../../enums/driving-location';
import { AfDrivingLocationComponent } from '../af-driving-location/af-driving-location.component';

@Component({
	selector: 'app-af-driving-locations',
	imports: [AfDrivingLocationComponent],
	templateUrl: './af-driving-locations.component.html',
	styleUrl: './af-driving-locations.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AfDrivingLocationsComponent {
	readonly title = input('Lokacije vožnje');
	readonly formGroup = input.required<FormGroup<RouteForm>>();
	readonly neutralCard = input(false, { transform: (v) => booleanAttribute(v) });

	protected readonly DrivingLocation = DrivingLocation;

	magicCorrectCity(): void {
		const newMagicCity =
			this.formGroup().value.totalDistance! -
			(this.formGroup().value.motorwayDriving ?? 0) -
			(this.formGroup().value.ruralDriving ?? 0);
		this.formGroup().controls.cityDriving.setValue(newMagicCity);
	}

	magicCorrectRural(): void {
		const newMagicCity =
			this.formGroup().value.totalDistance! -
			(this.formGroup().value.motorwayDriving ?? 0) -
			(this.formGroup().value.cityDriving ?? 0);
		this.formGroup().controls.ruralDriving.setValue(newMagicCity);
	}

	magicCorrectMotorway(): void {
		const newMagicCity =
			this.formGroup().value.totalDistance! -
			(this.formGroup().value.cityDriving ?? 0) -
			(this.formGroup().value.ruralDriving ?? 0);
		this.formGroup().controls.motorwayDriving.setValue(newMagicCity);
	}
}
