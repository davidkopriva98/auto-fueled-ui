import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'app-skeleton-vehicle-card',
    templateUrl: './skeleton-vehicle-card.component.html',
    styleUrls: ['./skeleton-vehicle-card.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [MatCardModule],
})
export class SkeletonVehicleCardComponent {}
