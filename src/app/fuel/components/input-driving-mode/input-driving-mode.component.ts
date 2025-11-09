import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, Component, effect, input, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatButtonToggleChange, MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
	selector: 'app-input-driving-mode',
	templateUrl: './input-driving-mode.component.html',
	styleUrls: ['./input-driving-mode.component.scss'],
	imports: [MatButtonToggleModule, NgOptimizedImage],
})
export class InputDrivingModeComponent {
	disable = input(false);
	isFirstFuel = input(true);
	selectedDrivingModes = input<string[]>([]);
	normalDrivingControl = input<FormControl>();
	ecoDrivingControl = input<FormControl>();
	stuckInQueuesControl = input<FormControl>();
	spiritedDrivingControl = input<FormControl>();
	roofBoxControl = input<FormControl>();
	showTitle = input(true, { transform: booleanAttribute });

	protected selectedModes = signal<string[]>([]);

	private firstLoad = false;

	constructor() {
		effect(() => {
			if (!this.firstLoad) {
				this.selectedModes.set(this.selectedDrivingModes().slice());
				this.firstLoad = true;
			}
		});
	}

	drivingModeChanged(event: MatButtonToggleChange): void {
		this.selectedModes.set(event.value as string[]);

		this.normalDrivingControl()?.setValue(this.selectedModes().includes('normal'));
		this.ecoDrivingControl()?.setValue(this.selectedModes().includes('eco'));
		this.stuckInQueuesControl()?.setValue(this.selectedModes().includes('queue'));
		this.spiritedDrivingControl()?.setValue(this.selectedModes().includes('spirited'));
		this.roofBoxControl()?.setValue(this.selectedModes().includes('roofBox'));
	}
}
