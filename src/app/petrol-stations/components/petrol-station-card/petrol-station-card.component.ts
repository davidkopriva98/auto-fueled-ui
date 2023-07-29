import { Component, Input } from '@angular/core';
import { PetrolStation } from '../../../entities/petrol-station';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'app-petrol-station-card',
    templateUrl: './petrol-station-card.component.html',
    styleUrls: ['./petrol-station-card.component.scss'],
    standalone: true,
    imports: [
        MatCardModule,
        NgIf,
        MatButtonModule,
        RouterLink,
        MatIconModule,
    ],
})
export class PetrolStationCardComponent {
	@Input() petrolStation?: PetrolStation;
}
