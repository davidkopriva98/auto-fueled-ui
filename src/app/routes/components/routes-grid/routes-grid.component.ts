import { Location } from '@angular/common';
import { HttpErrorResponse, HttpParams, httpResource, HttpResponse } from '@angular/common/http';
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	input,
	model,
	numberAttribute,
	output,
} from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { BaseComponent } from '../../../helpers/base-component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { QuicklyLinkVehicleComponent } from '../../dialogs/quickly-link-vehicle/quickly-link-vehicle.component';
import { Route } from '../../entities/route';
import { RoutesRestApiService } from '../../services/routes-rest-api.service';
import { RouteCardComponent } from '../route-card/route-card.component';

@Component({
	selector: 'app-routes-grid',
	imports: [AfGridComponent, AfNoDataComponent, RouteCardComponent, MatBadge, MatFabButton, MatIcon, MatMiniFabButton],
	templateUrl: './routes-grid.component.html',
	styleUrl: './routes-grid.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoutesGridComponent extends BaseComponent {
	readonly selectMultiple = input(false, { transform: booleanAttribute });
	readonly neutral = input(false, { transform: booleanAttribute });
	readonly quicklyLinkToVehicleId = input(NaN, { transform: numberAttribute });
	readonly hideLinkButton = input(false, { transform: booleanAttribute });
	readonly hideDeleteButton = input(false, { transform: booleanAttribute });
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly selectedLocationFilter = input<string>();
	readonly selectedRoutes = model<Route[]>([]);
	readonly selectedRouteCount = computed(() =>
		this.selectedRoutes().reduce((acc, current) => {
			const currentCount = acc.get(current.id!) ?? 0;
			acc.set(current.id!, currentCount + 1);

			return acc;
		}, new Map<number, number>()),
	);
	readonly routeClicked = output<Route>();
	readonly isLoading = output<boolean>();
	private routesFilterParams = computed(() => {
		if (this.selectedLocationFilter() && this.selectedLocationFilter()!.length > 0) {
			return new HttpParams().set('location', this.selectedLocationFilter()!);
		}
		return new HttpParams();
	});
	private routesApiService = inject(RoutesRestApiService);
	protected readonly routesResource = httpResource<Route[]>(() => ({
		url: this.routesApiService.getAllRoutesUrl,
		params: this.routesFilterParams(),
	}));
	readonly routes = computed(() => {
		if (this.routesResource.hasValue() && this.routesResource.statusCode() === 200) {
			return this.routesResource.value() ?? [];
		}
		return [];
	});
	private afDialog = inject(AfDialogService);
	private snackBar = inject(MatSnackBar);
	private location = inject(Location);

	constructor() {
		super('small', 'medium');

		effect(() => {
			this.isLoading.emit(this.routesResource.isLoading());
		});

		effect(() => {
			if (this.routesResource.error()) {
				const error = this.routesResource.error() as HttpErrorResponse;
				console.error(error);
				this.snackBar.open('Napaka pri pridobivanju podatkov.', 'OK');
				this.location.back();
			}
		});
	}

	deleteRoute(route: Route): void {
		this.routesApiService.deleteRoute(route.id!).subscribe({
			next: () => {
				this.routesResource.reload();
				this.snackBar
					.open('Uspešno izbrisan.', 'Razveljavi')
					.onAction()
					.subscribe(() => {
						const revertEntity = { ...route };
						revertEntity.id = undefined;
						this.routesApiService.createRoute(revertEntity).subscribe(() => this.routesResource.reload());
					});
			},
			error: (err: HttpErrorResponse) => {
				console.error(err);
				this.snackBar.open('Napaka pri brisanju.', 'OK');
			},
		});
	}

	handleRouteClick(route: Route): void {
		if (!this.selectMultiple()) {
			if (this.selectedRoutes().includes(route)) {
				this.selectedRoutes.update((routes) => routes.filter((r) => r.id !== route.id));
			} else {
				this.selectedRoutes.update((routes) => [...routes, route]);
			}
		}
	}

	addRouteToSelectedRoutes(route: Route): void {
		this.selectedRoutes.update((routes) => [...routes, route]);
	}

	removeRouteFromSelectedRoutes(route: Route): void {
		this.selectedRoutes.update((routes) => {
			const index = routes.indexOf(route);
			if (index > -1) {
				routes.splice(index, 1);
			}
			return [...routes];
		});
	}

	protected openQuicklyLinkDialog(routeId: number) {
		if (!isNaN(this.quicklyLinkToVehicleId())) {
			this.routesApiService.linkRoute(routeId, this.quicklyLinkToVehicleId()).subscribe({
				next: (response1: HttpResponse<object>) => {
					if (response1.status === 202) {
						this.snackBar.open(`Pot dodana vozilu ${this.quicklyLinkToVehicleId()}`);
					}
				},
			});
		} else {
			//TODO error handling
			this.afDialog
				.openDialog(QuicklyLinkVehicleComponent)
				.afterClosed()
				.subscribe((response?: number) => {
					if (response !== undefined) {
						this.routesApiService.linkRoute(routeId, response).subscribe({
							next: (response1: HttpResponse<object>) => {
								if (response1.status === 202) {
									this.snackBar.open(`Pot dodana vozilu ${response}`);
								}
							},
						});
					}
				});
		}
	}
}
