import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { HighlightDirective } from '../../../directives/highlight.directive';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { Route } from '../../entities/route';

@Component({
	selector: 'app-route-card',
	imports: [NgOptimizedImage, MatIconButton, MatIcon, AfCardComponent, HighlightDirective],
	templateUrl: './route-card.component.html',
	styleUrl: './route-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RouteCardComponent {
	readonly hidePointerCursor = input(false, { transform: booleanAttribute });
	readonly selectedRoutes = input<Route[]>([]);
	readonly hideDeleteButton = input(false);
	readonly hideLinkButton = input(false);
	readonly neutral = input(false, { transform: booleanAttribute });
	readonly route = input.required<Route>();
	readonly showActionButtons = input(true, { transform: booleanAttribute });

	readonly isSelected = computed(() => this.selectedRoutes().findIndex((r) => r.id === this.route().id) >= 0);

	readonly linkedClicked = output();
	readonly editClicked = output();
	readonly deleteClicked = output();
}
