import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { Trip } from '../../entities/trip';
import { TripCardComponent } from '../trip-card/trip-card.component';

@Component({
	selector: 'app-select-trip-card-holder',
	imports: [MatIcon, MatIconButton, TripCardComponent],
	templateUrl: './select-trip-card-holder.component.html',
	styleUrl: './select-trip-card-holder.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectTripCardHolderComponent {
	readonly trip = input.required<Trip>();
	readonly tripUsed = model(0);
}
