import { ChangeDetectionStrategy, Component, input, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { fadeInOut, fadeSlideInOut } from '../../../animations/animations';
import { BehaviorSubject } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgIf, NgOptimizedImage } from '@angular/common';
import { ThemePalette } from '@angular/material/core';

@Component({
	selector: 'app-input-driving-location',
	templateUrl: './input-driving-location.component.html',
	styleUrls: ['./input-driving-location.component.scss'],
	animations: [fadeSlideInOut, fadeInOut],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		NgIf,
		MatCheckboxModule,
		ReactiveFormsModule,
		FormsModule,
		MatSliderModule,
		MatButtonModule,
		MatIconModule,
		MatFormFieldModule,
		NgOptimizedImage,
	],
})
export class InputDrivingLocationComponent implements OnChanges {
	@Input() tripDistance?: number;
	@Input() cityFormControl?: FormControl<number | null>;
	@Input() ruralFormControl?: FormControl<number | null>;
	@Input() motorwayFormControl?: FormControl<number | null>;
	//@Input() typingTrip: Signal<boolean> = signal(false);
	typingTrip = input(false);
	@Output() hasErrors = new BehaviorSubject(false);

	cityKilometres = 0;
	ruralKilometres = 0;
	motorwayKilometres = 0;

	enableCity = false;
	enableRural = false;
	enableMotorway = false;
	sliderColour: ThemePalette = 'primary';

	private sliderSum = new Map<number, number>();

	ngOnChanges(changes: SimpleChanges) {
		if (changes['tripDistance']) {
			if (this.tripDistance && this.tripDistance > 0) {
				this.setDistances();
			}
		}
	}

	formatSliderLabel(value: number): string {
		return `${value}km`;
	}

	cityValueChanged(newValue: number): void {
		this.cityKilometres = newValue;
		this.sliderSum.set(0, newValue);
		this.cityFormControl?.setValue(this.cityKilometres);
		this.checkCorrectSum();
	}

	ruralValueChanged(newValue: number): void {
		this.ruralKilometres = newValue;
		this.sliderSum.set(1, newValue);
		this.ruralFormControl?.setValue(this.ruralKilometres);
		this.checkCorrectSum();
	}

	motorwayValueChanged(newValue: number): void {
		this.motorwayKilometres = newValue;
		this.sliderSum.set(2, newValue);
		this.motorwayFormControl?.setValue(this.motorwayKilometres);
		this.checkCorrectSum();
	}

	cityChecked(checked: boolean): void {
		if (checked) {
			this.sliderSum.set(0, this.cityKilometres);
			this.cityFormControl?.setValue(this.cityKilometres);
		} else {
			this.sliderSum.set(0, 0);
			this.cityFormControl?.setValue(null);
		}
		this.checkCorrectSum();
	}

	ruralChecked(checked: boolean): void {
		if (checked) {
			this.sliderSum.set(1, this.ruralKilometres);
			this.ruralFormControl?.setValue(this.ruralKilometres);
		} else {
			this.sliderSum.set(1, 0);
			this.ruralFormControl?.setValue(null);
		}
		this.checkCorrectSum();
	}

	motorwayChecked(checked: boolean): void {
		if (checked) {
			this.sliderSum.set(2, this.motorwayKilometres);
			this.motorwayFormControl?.setValue(this.motorwayKilometres);
		} else {
			this.sliderSum.set(2, 0);
			this.motorwayFormControl?.setValue(null);
		}
		this.checkCorrectSum();
	}

	magicCorrectCity(): void {
		const newMagicCity = this.tripDistance! - this.motorwayKilometres - this.ruralKilometres;
		this.cityValueChanged(newMagicCity);
	}

	magicCorrectRural(): void {
		const newMagicRural = this.tripDistance! - this.motorwayKilometres - this.cityKilometres;
		this.ruralValueChanged(newMagicRural);
	}

	magicCorrectMotorway(): void {
		const newMagicMotorway = this.tripDistance! - this.ruralKilometres - this.cityKilometres;
		this.motorwayValueChanged(newMagicMotorway);
	}

	private setDistances(): void {
		this.cityValueChanged(this.cityFormControl?.value ?? 0);
		this.ruralValueChanged(this.ruralFormControl?.value ?? 0);
		this.motorwayValueChanged(this.motorwayFormControl?.value ?? 0);

		this.enableCity = this.cityKilometres > 0;
		this.enableRural = this.ruralKilometres > 0;
		this.enableMotorway = this.motorwayKilometres > 0;
	}

	private checkCorrectSum(): void {
		if (
			[...this.sliderSum.values()].reduce((previousValue, currentValue) => previousValue + currentValue) >
				this.tripDistance! &&
			this.tripDistance
		) {
			this.hasErrors.next(true);
			this.sliderColour = 'warn';
		} else {
			this.hasErrors.next(false);
			this.sliderColour = 'primary';
		}
	}
}
