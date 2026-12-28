import { Component, computed, DestroyRef, effect, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { provideDateFnsDatetimeAdapter } from '@ng-matero/extensions-date-fns-adapter';
import { getDate, getHours, getMinutes, getMonth, getYear, set } from 'date-fns';

import { DeviceSizeService } from '../../services/device-size.service';
import { AfGridComponent } from '../../shared/components/af-grid/af-grid.component';
import { Gap } from '../../shared/types/gap.type';

@Component({
	selector: 'app-input-date',
	templateUrl: './input-date.component.html',
	styleUrls: ['./input-date.component.scss'],
	imports: [MatFormFieldModule, MtxDatetimepickerModule, MatInputModule, ReactiveFormsModule, AfGridComponent],
	providers: [provideDateFnsDatetimeAdapter()],
})
export class InputDateComponent {
	readonly datetimeFormControl = input.required<FormControl<Date | null>>();
	readonly disableTime = input<boolean>(false);
	readonly disableDate = input<boolean>(false);
	readonly setAsCurrent = input<boolean>(true);

	readonly gridColumnGap = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'large'));
	protected deviceSize = inject(DeviceSizeService);

	dateFormControl: FormControl<Date | null> = new FormControl<Date>(new Date(), { nonNullable: true });
	timeFormControl: FormControl<Date | null> = new FormControl<Date>(new Date(), { nonNullable: true });
	private destroy = inject(DestroyRef);

	constructor() {
		effect(() => {
			if (this.disableTime()) {
				this.timeFormControl.disable();
			} else {
				this.timeFormControl.enable();
			}
		});
		effect(() => {
			if (this.disableDate()) {
				this.dateFormControl.disable();
			} else {
				this.dateFormControl.enable();
			}
		});
		effect(() => {
			if (this.setAsCurrent()) {
				this.dateFormControl = new FormControl<Date>(new Date(), { nonNullable: true });
				this.timeFormControl = new FormControl<Date>(new Date(), { nonNullable: true });
			} else {
				this.dateFormControl = new FormControl<Date | null>(null);
				this.timeFormControl = new FormControl<Date | null>(null);
			}
		});

		effect(() => {
			if (this.datetimeFormControl() != null) {
				this.datetimeFormControl()
					.valueChanges.pipe(takeUntilDestroyed(this.destroy))
					.subscribe(() => {
						this.setDateTime();
					});

				this.setDateTime();
			}
		});
	}

	private setDateTime(): void {
		if (this.setAsCurrent()) {
			this.dateFormControl.setValue(this.datetimeFormControl().value ?? new Date());
			this.timeFormControl.setValue(this.datetimeFormControl().value ?? new Date());
		} else {
			this.dateFormControl.setValue(this.datetimeFormControl().value);
			this.timeFormControl.setValue(this.datetimeFormControl().value);
		}
	}

	dateChanged() {
		this.datetimeFormControl().setValue(
			set(this.datetimeFormControl().value!, {
				date: getDate(this.dateFormControl.value!),
				month: getMonth(this.dateFormControl.value!),
				year: getYear(this.dateFormControl.value!),
			}),
		);
	}

	timeChanged() {
		this.datetimeFormControl().setValue(
			set(this.datetimeFormControl().value!, {
				hours: getHours(this.timeFormControl.value!),
				minutes: getMinutes(this.timeFormControl.value!),
				seconds: 0,
				milliseconds: 0,
			}),
		);
	}
}
