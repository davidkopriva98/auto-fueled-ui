import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
	selector: 'app-skeleton-vehicle-card',
	templateUrl: './skeleton-vehicle-card.component.html',
	styleUrls: ['./skeleton-vehicle-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonVehicleCardComponent {}
