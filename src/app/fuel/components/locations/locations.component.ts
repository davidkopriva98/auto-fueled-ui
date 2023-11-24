import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
	selector: 'app-locations',
	standalone: true,
	imports: [CommonModule, NgOptimizedImage],
	templateUrl: './locations.component.html',
	styleUrls: ['./locations.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LocationsComponent {
	@Input() city?: number;
	@Input() rural?: number;
	@Input() motorway?: number;
	@Input() unknown?: number;
	@Input({ required: true }) trip!: number;

	protected readonly Math = Math;
}
