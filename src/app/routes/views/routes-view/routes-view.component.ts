import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, numberAttribute, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFabButton, MatIconButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

import { AfNavbarComponent } from '../../../components/af-navbar/af-navbar.component';
import { BaseComponent } from '../../../helpers/base-component';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { AfSkeletonCardComponent } from '../../../shared/components/skeletons/af-skeleton-card/af-skeleton-card.component';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { isTwinkleLightsActive } from '../../../shared/holiday/holiday-season';
import { RouteLocationFilterComponent } from '../../components/route-location-filter/route-location-filter.component';
import { RoutesGridComponent } from '../../components/routes-grid/routes-grid.component';
import { SelectedRouteMapComponent } from '../../components/selected-route-map/selected-route-map.component';
import { Route } from '../../entities/route';

@Component({
	selector: 'app-trips-view',
	imports: [
		NgOptimizedImage,
		MatFabButton,
		MatIcon,
		AfNavbarComponent,
		AfCardComponent,
		FormsModule,
		AfSkeletonGridCardsComponent,
		AfSkeletonCardComponent,
		MatMiniFabButton,
		NgTemplateOutlet,
		ReactiveFormsModule,
		RouterLink,
		RoutesGridComponent,
		SelectedRouteMapComponent,
		RouteLocationFilterComponent,
		MatIconButton,
		MatProgressSpinner,
	],
	templateUrl: './routes-view.component.html',
	styleUrl: './routes-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'page-column' },
	animations: [skeletonFadeOut],
})
export class RoutesViewComponent extends BaseComponent {
	readonly quicklyAddToVehicle = input(NaN, { transform: numberAttribute });
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly filterPadding = computed(() =>
		this.deviceSize.isHandset()
			? 'var(--af-gap-small) var(--af-gap-small) 0'
			: 'var(--af-gap-medium) var(--af-gap-medium) 0',
	);
	readonly isMapVisible = signal(!this.deviceSize.isHandset());
	readonly selectedLocationFilter = signal<string | undefined>(undefined);
	readonly selectedRoutes = signal<Route[]>([]);
	readonly areRoutesLoading = signal(true);
	readonly areRouteLocationsLoading = signal(true);
	readonly isLoading = computed(() => this.areRoutesLoading() || this.areRouteLocationsLoading());
	protected readonly isChristmasTime = isTwinkleLightsActive;
	protected readonly isNaN = isNaN;

	constructor() {
		super('small', 'medium');
	}
}
