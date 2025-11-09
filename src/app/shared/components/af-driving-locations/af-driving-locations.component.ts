import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	input,
	model,
	output,
} from '@angular/core';
import { MatError } from '@angular/material/form-field';

import { DrivingLocation } from '../../enums/driving-location';
import { AfDrivingLocationComponent } from '../af-driving-location/af-driving-location.component';

@Component({
	selector: 'app-af-driving-locations',
	imports: [AfDrivingLocationComponent, MatError],
	templateUrl: './af-driving-locations.component.html',
	styleUrl: './af-driving-locations.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AfDrivingLocationsComponent {
	readonly title = input('Lokacije vožnje');
	readonly cityKilometres = model<number | undefined>(undefined);
	readonly ruralKilometres = model<number | undefined>(undefined);
	readonly motorwayKilometres = model<number | undefined>(undefined);
	readonly neutralCard = input(false, { transform: (v) => booleanAttribute(v) });
	readonly maxDistance = input.required<number>();
	readonly sumError = computed(
		() =>
			(this.cityKilometres() ?? 0) + (this.ruralKilometres() ?? 0) + (this.motorwayKilometres() ?? 0) >
			this.maxDistance(),
	);
	containsError = output<boolean>();
	protected readonly DrivingLocation = DrivingLocation;

	constructor() {
		effect(() => {
			this.containsError.emit(this.sumError());
		});
	}

	magicCorrectCity(): void {
		const newMagicCity = this.maxDistance() - (this.motorwayKilometres() ?? 0) - (this.ruralKilometres() ?? 0);
		this.cityKilometres.set(newMagicCity);
	}

	magicCorrectRural(): void {
		const newMagicCity = this.maxDistance() - (this.motorwayKilometres() ?? 0) - (this.cityKilometres() ?? 0);
		this.ruralKilometres.set(newMagicCity);
	}

	magicCorrectMotorway(): void {
		const newMagicCity = this.maxDistance() - (this.cityKilometres() ?? 0) - (this.ruralKilometres() ?? 0);
		this.motorwayKilometres.set(newMagicCity);
	}
}
