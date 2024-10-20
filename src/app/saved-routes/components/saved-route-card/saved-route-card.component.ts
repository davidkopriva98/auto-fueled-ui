import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { SavedRoute } from '../../entities/saved-route';
import { MatCard } from '@angular/material/card';
import { NgOptimizedImage } from '@angular/common';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-saved-route-card',
	standalone: true,
	imports: [MatCard, NgOptimizedImage, MatIconButton, MatIcon, RouterLink],
	templateUrl: './saved-route-card.component.html',
	styleUrl: './saved-route-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SavedRouteCardComponent {
	savedRoute = input.required<SavedRoute>();
	showActionButtons = input(true);

	deleteClicked = output();

	protected tripSum = computed(
		() =>
			(this.savedRoute().cityDriving ?? 0) +
			(this.savedRoute().ruralDriving ?? 0) +
			(this.savedRoute().motorwayDriving ?? 0),
	);
}
