import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { NgOptimizedImage } from '@angular/common';

@Component({
	selector: 'app-part-route-type-select',
	standalone: true,
	imports: [MatButton, MatIcon, MatIconButton, NgOptimizedImage],
	templateUrl: './part-route-type-select.component.html',
	styleUrl: './part-route-type-select.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PartRouteTypeSelectComponent {
	@Output() addToCity = new EventEmitter<unknown>();
	@Output() addToMotorway = new EventEmitter<unknown>();
	@Output() addToRural = new EventEmitter<unknown>();
	@Output() zoomToRoad = new EventEmitter<unknown>();
}
