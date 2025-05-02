import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
	selector: 'app-locations',
	imports: [CommonModule, NgOptimizedImage],
	templateUrl: './locations.component.html',
	styleUrls: ['./locations.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationsComponent {
	readonly city = input<number>();
	readonly rural = input<number>();
	readonly motorway = input<number>();
	readonly unknown = input<number>();
	readonly trip = input.required<number>();

	protected readonly Math = Math;
}
