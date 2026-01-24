import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { BasicRouteCardComponent } from '../../components/basic-route-card/basic-route-card.component';
import { Route } from '../../entities/route';
import { RoutesRestApiService } from '../../services/routes-rest-api.service';

@Component({
	selector: 'app-linked-routes-overlay',
	imports: [
		MatCardModule,
		MatButtonModule,
		MatIconModule,
		MatProgressSpinner,
		AfGridComponent,
		BasicRouteCardComponent,
	],
	templateUrl: './linked-routes-overlay.component.html',
	styleUrls: ['./linked-routes-overlay.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkedRoutesOverlayComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
	private vehicleApi = inject(VehicleRestApiService);
	private readonly linkedRoutesResource = httpResource<Route[]>(
		() => this.vehicleApi.vehicleLinkedRoutesUrl(this.vehicleId()),
		{
			defaultValue: [],
		},
	);
	readonly linkedRoutes = computed(() => {
		if (this.linkedRoutesResource.hasValue()) {
			return this.linkedRoutesResource.value();
		}
		return [];
	});
	readonly loading = this.linkedRoutesResource.isLoading;
	private snackbar = inject(MatSnackBar);
	private routesApi = inject(RoutesRestApiService);

	deleteRoute(route: Route): void {
		if (route.temporary) {
			this.routesApi.deleteRoute(route.id!).subscribe({
				next: () => {
					this.snackbar.open('Uspešno izbrisan.');
					this.linkedRoutesResource.reload();
				},
				error: (err) => {
					console.error('Error while deleting temp route.', err);
					this.snackbar.open('Napaka pri brisanju.');
				},
			});
		} else {
			this.routesApi.unlinkRoute(route.id!, this.vehicleId()).subscribe({
				next: () => {
					this.snackbar.open('Uspešno izbrisan.');
					this.linkedRoutesResource.reload();
				},
				error: (err) => {
					console.error('Error while removing link route.', err);
					this.snackbar.open('Napaka pri brisanju.');
				},
			});
		}
	}
}
