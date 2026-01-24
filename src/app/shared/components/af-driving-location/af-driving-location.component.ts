import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatError, MatFormField, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';

import { DrivingLocation } from '../../enums/driving-location';

@Component({
	selector: 'app-af-driving-location',
	imports: [
		MatCard,
		MatFormField,
		MatIcon,
		MatIconButton,
		MatInput,
		NgOptimizedImage,
		FormsModule,
		MatSuffix,
		MatError,
		ReactiveFormsModule,
	],
	templateUrl: './af-driving-location.component.html',
	styleUrl: './af-driving-location.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AfDrivingLocationComponent {
	readonly numberFormControl = input.required<FormControl<number>>();
	readonly drivingLocation = input.required<DrivingLocation>();
	readonly neutralCard = input(false, { transform: booleanAttribute });
	readonly autoFixClicked = output();
	readonly maxDistance = input.required<number>();
	readonly disabledInput = input(false, { transform: booleanAttribute });
	readonly image = computed(() => {
		switch (this.drivingLocation()) {
			case DrivingLocation.CITY:
				return 'assets/icons/city.png';
			case DrivingLocation.RURAL:
				return 'assets/icons/hills.png';
			case DrivingLocation.MOTORWAY:
				return 'assets/icons/motorway.png';
		}
	});
	protected readonly DrivingLocation = DrivingLocation;
}
