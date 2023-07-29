import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'app-skeleton-petrol-station-card',
    templateUrl: './skeleton-petrol-station-card.component.html',
    styleUrls: ['./skeleton-petrol-station-card.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [MatCardModule],
})
export class SkeletonPetrolStationCardComponent {}
