import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Trip } from '../../entities/trip';
import { MatCard } from '@angular/material/card';
import { NgOptimizedImage } from '@angular/common';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MtxTooltip } from '@ng-matero/extensions/tooltip';

@Component({
	selector: 'app-trip-card',
	standalone: true,
	imports: [MatCard, NgOptimizedImage, MatIconButton, MatIcon, RouterLink, MtxTooltip],
	templateUrl: './trip-card.component.html',
	styleUrl: './trip-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripCardComponent {
	trip = input.required<Trip>();
	showActionButtons = input(true);

	deleteClicked = output();

	protected tripSum = computed(
		() => (this.trip().cityDriving ?? 0) + (this.trip().ruralDriving ?? 0) + (this.trip().motorwayDriving ?? 0),
	);
}
