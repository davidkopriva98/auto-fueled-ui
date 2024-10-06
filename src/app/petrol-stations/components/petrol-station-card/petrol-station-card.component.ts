import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PetrolStation } from '../../../entities/petrol-station';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgOptimizedImage } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
	selector: 'app-petrol-station-card',
	templateUrl: './petrol-station-card.component.html',
	styleUrls: ['./petrol-station-card.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatCardModule, MatButtonModule, RouterLink, MatIconModule, NgOptimizedImage],
})
export class PetrolStationCardComponent {
	petrolStation = input.required<PetrolStation>();
}
