import { Component, DestroyRef, inject, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { getDate, getHours, getMinutes, getMonth, getYear, set } from 'date-fns';
import { BehaviorSubject } from 'rxjs';
import { MatInputModule } from '@angular/material/input';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
	selector: 'app-input-date',
	templateUrl: './input-date.component.html',
	styleUrls: ['./input-date.component.scss'],
	standalone: true,
	imports: [MatFormFieldModule, MtxDatetimepickerModule, MatInputModule, ReactiveFormsModule],
})
export class InputDateComponent implements OnInit {
	@Input({ required: true }) datetimeFormControl!: FormControl<Date | null>;
	@Input() disabled?: BehaviorSubject<boolean>;

	dateFormControl: FormControl<Date> = new FormControl<Date>(new Date(), { nonNullable: true });
	timeFormControl: FormControl<Date> = new FormControl<Date>(new Date(), { nonNullable: true });

	private destroy = inject(DestroyRef);

	ngOnInit(): void {
		this.disabled?.pipe(takeUntilDestroyed(this.destroy)).subscribe((value) => {
			if (value) {
				this.dateFormControl.disable();
				this.timeFormControl.disable();
			} else {
				this.dateFormControl.enable();
				this.timeFormControl.enable();
			}
		});
		if (this.datetimeFormControl.value != null) {
			this.dateFormControl.setValue(this.datetimeFormControl.value);
			this.timeFormControl.setValue(this.datetimeFormControl.value);
		}
	}

	dateChanged() {
		this.datetimeFormControl.setValue(
			set(this.datetimeFormControl.value!, {
				date: getDate(this.dateFormControl.value),
				month: getMonth(this.dateFormControl.value),
				year: getYear(this.dateFormControl.value),
			})
		);
	}
	timeChanged() {
		this.datetimeFormControl.setValue(
			set(this.datetimeFormControl.value!, {
				hours: getHours(this.timeFormControl.value),
				minutes: getMinutes(this.timeFormControl.value),
				seconds: 0,
				milliseconds: 0,
			})
		);
	}
}
