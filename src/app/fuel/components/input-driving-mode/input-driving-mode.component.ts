import { Component, Input } from '@angular/core';
import { MatButtonToggleChange, MatButtonToggleModule } from '@angular/material/button-toggle';
import { FormControl } from '@angular/forms';

@Component({
    selector: 'app-input-driving-mode',
    templateUrl: './input-driving-mode.component.html',
    styleUrls: ['./input-driving-mode.component.scss'],
    standalone: true,
    imports: [MatButtonToggleModule],
})
export class InputDrivingModeComponent {
	@Input() isFirstFuel = true;
	@Input() selectedDrivingModes: string[] = [];
	@Input() normalDrivingControl?: FormControl;
	@Input() ecoDrivingControl?: FormControl;
	@Input() stuckInQueuesControl?: FormControl;
	@Input() spiritedDrivingControl?: FormControl;

	drivingModeChanged(event: MatButtonToggleChange): void {
		this.selectedDrivingModes = event.value;

		this.normalDrivingControl!.setValue(this.selectedDrivingModes?.includes('normal'));
		this.ecoDrivingControl!.setValue(this.selectedDrivingModes?.includes('eco'));
		this.stuckInQueuesControl!.setValue(this.selectedDrivingModes?.includes('queue'));
		this.spiritedDrivingControl!.setValue(this.selectedDrivingModes?.includes('spirited'));
	}
}
