import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSlideToggle } from '@angular/material/slide-toggle';

import { RouteLocationFilterComponent } from '../../components/route-location-filter/route-location-filter.component';
import { RoutesGridComponent } from '../../components/routes-grid/routes-grid.component';
import { SelectedRouteMapComponent } from '../../components/selected-route-map/selected-route-map.component';
import { Route } from '../../entities/route';

@Component({
	selector: 'app-select-existing-route',
	imports: [
		MatButton,
		MatDialogActions,
		MatDialogContent,
		MatDialogTitle,
		MatProgressSpinner,
		ReactiveFormsModule,
		RoutesGridComponent,
		MatDialogClose,
		RouteLocationFilterComponent,
		MatSlideToggle,
		SelectedRouteMapComponent,
	],
	templateUrl: './select-existing-route.component.html',
	styleUrl: './select-existing-route.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectExistingRouteComponent {
	readonly areRoutesLoading = signal(true);
	readonly areRouteLocationsLoading = signal(true);
	readonly selectedLocationFilter = signal<string | undefined>(undefined);
	readonly isLoading = computed(() => this.areRoutesLoading() || this.areRouteLocationsLoading());
	readonly selectedRoutes = signal<Route[]>([]);
	readonly showMap = signal(false);
}
