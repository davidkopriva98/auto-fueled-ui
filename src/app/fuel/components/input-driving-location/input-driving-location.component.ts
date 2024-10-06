import { ChangeDetectionStrategy, Component, computed, effect, input, model, output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgOptimizedImage } from '@angular/common';
import { MatInput } from '@angular/material/input';
import { MatCard } from '@angular/material/card';
import { debounceTime, Subject } from 'rxjs';
import { fadeSlideInOut } from '../../../animations/animations';

@Component({
	selector: 'app-input-driving-location',
	templateUrl: './input-driving-location.component.html',
	styleUrls: ['./input-driving-location.component.scss'],
	animations: [fadeSlideInOut],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MatCheckboxModule,
		ReactiveFormsModule,
		FormsModule,
		MatSliderModule,
		MatButtonModule,
		MatIconModule,
		MatFormFieldModule,
		NgOptimizedImage,
		MatInput,
		MatCard,
	],
})
export class InputDrivingLocationComponent {
	tripDistance = input.required<number | undefined>();
	cityFormControl = input.required<FormControl<number | null>>();
	ruralFormControl = input.required<FormControl<number | null>>();
	motorwayFormControl = input.required<FormControl<number | null>>();
	typingTrip = input(false);

	hasErrors = output<boolean>();

	cityKilometres = model<number | undefined>(undefined);
	ruralKilometres = model<number | undefined>(undefined);
	motorwayKilometres = model<number | undefined>(undefined);

	protected cityInputSubject = new Subject<undefined>();
	protected ruralInputSubject = new Subject<undefined>();
	protected motorwayInputSubject = new Subject<undefined>();

	protected kilometresSum = computed(
		() => (this.cityKilometres() ?? 0) + (this.ruralKilometres() ?? 0) + (this.motorwayKilometres() ?? 0),
	);

	constructor() {
		this.cityInputSubject.pipe(debounceTime(250)).subscribe(() => {
			if (this.cityKilometres() !== undefined && this.cityKilometres()! <= 0) {
				this.cityKilometres.set(undefined);
			}
		});

		this.ruralInputSubject.pipe(debounceTime(250)).subscribe(() => {
			if (this.ruralKilometres() !== undefined && this.ruralKilometres()! <= 0) {
				this.ruralKilometres.set(undefined);
			}
		});

		this.motorwayInputSubject.pipe(debounceTime(250)).subscribe(() => {
			if (this.motorwayKilometres() !== undefined && this.motorwayKilometres()! <= 0) {
				this.motorwayKilometres.set(undefined);
			}
		});

		effect(() => {
			this.cityFormControl().setValue(this.cityKilometres() ?? null);
		});
		effect(() => {
			this.ruralFormControl().setValue(this.ruralKilometres() ?? null);
		});
		effect(() => {
			this.motorwayFormControl().setValue(this.motorwayKilometres() ?? null);
		});

		effect(() => {
			this.hasErrors.emit((this.tripDistance() ?? 0) < this.kilometresSum());
		});
	}

	magicCorrectCity(): void {
		const newMagicCity = this.tripDistance()! - (this.motorwayKilometres() ?? 0) - (this.ruralKilometres() ?? 0);
		this.cityKilometres.set(newMagicCity);
	}

	magicCorrectRural(): void {
		const newMagicCity = this.tripDistance()! - (this.motorwayKilometres() ?? 0) - (this.cityKilometres() ?? 0);
		this.ruralKilometres.set(newMagicCity);
	}

	magicCorrectMotorway(): void {
		const newMagicCity = this.tripDistance()! - (this.cityKilometres() ?? 0) - (this.ruralKilometres() ?? 0);
		this.motorwayKilometres.set(newMagicCity);
	}
}
