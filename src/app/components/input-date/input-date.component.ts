import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { getDate, getHours, getMinutes, getMonth, getYear, set } from 'date-fns';

@Component({
	selector: 'app-input-date',
	templateUrl: './input-date.component.html',
	styleUrls: ['./input-date.component.scss'],
})
export class InputDateComponent {
	@Input() datetimeFormControl?: FormControl<Date>;

	dateFormControl: FormControl<Date> = new FormControl<Date>(new Date(), { nonNullable: true });
	timeFormControl: FormControl<Date> = new FormControl<Date>(new Date(), { nonNullable: true });

	dateChanged() {
		this.datetimeFormControl!.setValue(
			set(this.datetimeFormControl!.value, {
				date: getDate(this.dateFormControl.value),
				month: getMonth(this.dateFormControl.value),
				year: getYear(this.dateFormControl.value),
			})
		);
	}
	timeChanged() {
		this.datetimeFormControl!.setValue(
			set(this.datetimeFormControl!.value, {
				hours: getHours(this.timeFormControl.value),
				minutes: getMinutes(this.timeFormControl.value),
				seconds: 0,
				milliseconds: 0,
			})
		);
	}
}
