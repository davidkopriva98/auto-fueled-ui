import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Trip } from '../../entities/trip';
import { MatCard } from '@angular/material/card';
import { NgOptimizedImage } from '@angular/common';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MtxTooltip } from '@ng-matero/extensions/tooltip';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';

@Component({
	selector: 'app-trip-card',
	imports: [MatCard, NgOptimizedImage, MatIconButton, MatIcon, MtxTooltip, AfCardComponent],
	templateUrl: './trip-card.component.html',
	styleUrl: './trip-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripCardComponent {
	readonly neutral = input(false, { transform: booleanAttribute });
	readonly trip = input.required<Trip>();
	readonly showActionButtons = input(true, { transform: booleanAttribute });

	readonly editClicked = output();
	readonly deleteClicked = output();

	protected readonly tripSum = computed(
		() => (this.trip().cityDriving ?? 0) + (this.trip().ruralDriving ?? 0) + (this.trip().motorwayDriving ?? 0),
	);
}
