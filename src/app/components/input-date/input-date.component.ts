import { Component, EventEmitter, Input, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { getDate, getHours, getMinutes, getMonth, getYear, set } from 'date-fns';
import { BehaviorSubject, Subscription } from 'rxjs';
import { MatInputModule } from '@angular/material/input';
import { MtxDatetimepickerModule } from '@ng-matero/extensions/datetimepicker';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
    selector: 'app-input-date',
    templateUrl: './input-date.component.html',
    styleUrls: ['./input-date.component.scss'],
    standalone: true,
    imports: [
        MatFormFieldModule,
        MtxDatetimepickerModule,
        MatInputModule,
        ReactiveFormsModule,
    ],
})
export class InputDateComponent implements OnInit, OnDestroy {
	@Input() datetimeFormControl?: FormControl<Date | null>;
	@Input() dateIsSet?: EventEmitter<unknown>;
	@Input() disabled?: BehaviorSubject<boolean>;

	dateFormControl: FormControl<Date> = new FormControl<Date>(new Date(), { nonNullable: true });
	timeFormControl: FormControl<Date> = new FormControl<Date>(new Date(), { nonNullable: true });

	private disabledSubscription?: Subscription;
	private dateSubscription?: Subscription;

	ngOnInit(): void {
		this.disabledSubscription = this.disabled?.subscribe((value) => {
			if (value) {
				this.dateFormControl.disable();
				this.timeFormControl.disable();
			} else {
				this.dateFormControl.enable();
				this.timeFormControl.enable();
			}
		});
		this.dateSubscription = this.dateIsSet?.subscribe(() => {
			this.dateFormControl.setValue(this.datetimeFormControl?.value!);
			this.timeFormControl.setValue(this.datetimeFormControl?.value!);
		});
	}

	ngOnDestroy(): void {
		if (this.disabledSubscription) {
			this.disabledSubscription.unsubscribe();
			this.disabledSubscription = undefined;
		}
		if (this.dateSubscription) {
			this.dateSubscription.unsubscribe();
			this.dateSubscription = undefined;
		}
	}

	dateChanged() {
		this.datetimeFormControl!.setValue(
			set(this.datetimeFormControl!.value!, {
				date: getDate(this.dateFormControl.value),
				month: getMonth(this.dateFormControl.value),
				year: getYear(this.dateFormControl.value),
			})
		);
	}
	timeChanged() {
		this.datetimeFormControl!.setValue(
			set(this.datetimeFormControl!.value!, {
				hours: getHours(this.timeFormControl.value),
				minutes: getMinutes(this.timeFormControl.value),
				seconds: 0,
				milliseconds: 0,
			})
		);
	}
}
