import { NgOptimizedImage } from '@angular/common';
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	DestroyRef,
	effect,
	inject,
	input,
	output,
	signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatSliderModule } from '@angular/material/slider';
import { debounceTime, Subject } from 'rxjs';

import { fadeSlideInOut } from '../../../animations/animations';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { DesiredDialogWidth } from '../../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { SelectTripDialogComponent } from '../../../trips/dialogs/select-trip-dialog/select-trip-dialog.component';
import { Trip } from '../../../trips/entities/trip';

@Component({
	selector: 'app-input-driving-location',
	templateUrl: './input-driving-location.component.html',
	styleUrls: ['./input-driving-location.component.scss'],
	animations: [fadeSlideInOut],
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
		AfCardComponent,
	],
})
export class InputDrivingLocationComponent {
	readonly neutral = input(false, { transform: booleanAttribute });
	readonly tripDistance = input.required<number | undefined>();
	readonly cityFormControl = input.required<FormControl<number | null>>();
	readonly ruralFormControl = input.required<FormControl<number | null>>();
	readonly motorwayFormControl = input.required<FormControl<number | null>>();
	readonly showSavedRoutesButton = input(false, { transform: booleanAttribute });
	readonly vehicleId = input<number>();

	readonly hasErrors = output<boolean>();
	readonly addToDescription = output<string>();

	cityKilometres = signal<number | undefined>(undefined);
	ruralKilometres = signal<number | undefined>(undefined);
	motorwayKilometres = signal<number | undefined>(undefined);

	protected cityInputSubject = new Subject<undefined>();
	protected ruralInputSubject = new Subject<undefined>();
	protected motorwayInputSubject = new Subject<undefined>();

	protected kilometresSum = computed(
		() => (this.cityKilometres() ?? 0) + (this.ruralKilometres() ?? 0) + (this.motorwayKilometres() ?? 0),
	);
	protected hasNegativeValues = computed(
		() =>
			(this.cityKilometres() !== undefined && this.cityKilometres()! < 0) ||
			(this.ruralKilometres() !== undefined && this.ruralKilometres()! < 0) ||
			(this.motorwayKilometres() !== undefined && this.motorwayKilometres()! < 0),
	);

	private afDialog = inject(AfDialogService);
	private destroy = inject(DestroyRef);
	private init = true;

	constructor() {
		effect(() => {
			if (this.init) {
				this.cityKilometres = signal(this.cityFormControl().value ?? undefined);
				this.ruralKilometres = signal(this.ruralFormControl().value ?? undefined);
				this.motorwayKilometres = signal(this.motorwayFormControl().value ?? undefined);

				this.kilometresSum = computed(
					() => (this.cityKilometres() ?? 0) + (this.ruralKilometres() ?? 0) + (this.motorwayKilometres() ?? 0),
				);
				this.hasNegativeValues = computed(
					() =>
						(this.cityKilometres() !== undefined && this.cityKilometres()! < 0) ||
						(this.ruralKilometres() !== undefined && this.ruralKilometres()! < 0) ||
						(this.motorwayKilometres() !== undefined && this.motorwayKilometres()! < 0),
				);
			}
			this.init = false;
		});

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
			this.hasErrors.emit((this.tripDistance() ?? 0) < this.kilometresSum() || this.hasNegativeValues());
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

	openSavedRoutes(): void {
		const dialogRef = this.afDialog.openDialog(
			SelectTripDialogComponent,
			{
				data: { vehicleId: this.vehicleId() },
			},
			DesiredDialogWidth.NINETY_FIVE,
		);

		dialogRef
			.afterClosed()
			.pipe(takeUntilDestroyed(this.destroy))
			.subscribe((data?: Trip) => {
				if (data !== undefined) {
					const savedData = data;
					if (savedData.cityDriving !== undefined) {
						this.cityKilometres.set((this.cityKilometres() ?? 0) + savedData.cityDriving);
					}
					if (savedData.ruralDriving !== undefined) {
						this.ruralKilometres.set((this.ruralKilometres() ?? 0) + savedData.ruralDriving);
					}
					if (savedData.motorwayDriving !== undefined) {
						this.motorwayKilometres.set((this.motorwayKilometres() ?? 0) + savedData.motorwayDriving);
					}
					this.addToDescription.emit(savedData.name.trim());
				}
			});
	}
}
