import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
	selector: 'app-skeleton-petrol-station-card',
	templateUrl: './skeleton-petrol-station-card.component.html',
	styleUrls: ['./skeleton-petrol-station-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonPetrolStationCardComponent {}
