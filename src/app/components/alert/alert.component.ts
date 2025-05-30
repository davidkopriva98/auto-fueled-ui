import { Component, input } from '@angular/core';

@Component({
	selector: 'app-alert',
	templateUrl: './alert.component.html',
	styleUrls: ['./alert.component.scss'],
	standalone: true,
})
export class AlertComponent {
	readonly text = input.required<string>();
}
