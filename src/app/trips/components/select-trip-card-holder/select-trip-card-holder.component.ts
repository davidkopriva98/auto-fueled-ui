import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { Trip } from '../../entities/trip';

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
