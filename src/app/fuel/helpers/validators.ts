import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const atLeastOneValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
	if (
		(control.get('cityDriving')?.value != null && control.get('cityDriving')?.value > 0) ||
		(control.get('ruralDriving')?.value != null && control.get('ruralDriving')?.value > 0) ||
		(control.get('motorwayDriving')?.value != null && control.get('motorwayDriving')?.value > 0)
	) {
		return null;
	} else {
		return { distanceRequired: 'error' };
	}
};
