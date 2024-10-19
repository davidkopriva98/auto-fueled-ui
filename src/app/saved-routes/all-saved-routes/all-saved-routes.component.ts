import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { SavedRoutesApiService } from '../services/saved-routes-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SavedRoute } from '../entities/saved-route';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { NgOptimizedImage } from '@angular/common';
import { SavedRouteCardComponent } from '../components/saved-route-card/saved-route-card.component';
import { isChristmasTime } from '../../helpers/christmas-time';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
	selector: 'app-all-saved-routes',
	standalone: true,
	imports: [MtxLoader, NgOptimizedImage, SavedRouteCardComponent, MatFabButton, MatIcon, RouterLink],
	templateUrl: './all-saved-routes.component.html',
	styleUrl: './all-saved-routes.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllSavedRoutesComponent extends BaseComponent {
	loading = signal(true);
	savedRoutes = signal<SavedRoute[]>([]);
	protected readonly isChristmasTime = isChristmasTime;
	private savedRouteApi = inject(SavedRoutesApiService);
	private snackBar = inject(MatSnackBar);

	constructor() {
		super();
		this.getAllSavedRoutes();

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: false,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.ALL_SAVED_ROUTE,
				});
			},
			{ allowSignalWrites: true },
		);
	}

	deleteSavedRoute(savedRoute: SavedRoute): void {
		this.loading.set(true);
		this.savedRouteApi.deleteSavedRoute(savedRoute.id!).subscribe({
			next: (value) => {
				this.snackBar
					.open('Uspešno izbrisan.', 'Razveljavi')
					.onAction()
					.subscribe(() => {
						const revertEntity = { ...savedRoute };
						revertEntity.id = undefined;
						this.savedRouteApi.createSaveRoute(revertEntity).subscribe(() => this.getAllSavedRoutes());
					});
				this.getAllSavedRoutes();
			},
			error: (err: HttpErrorResponse) => {
				console.error(err);
				this.snackBar.open('Napaka pri brisanju.', 'OK');
				this.getAllSavedRoutes();
			},
		});
	}

	private getAllSavedRoutes(): void {
		this.savedRouteApi.getAllSavedRoutes().subscribe({
			next: (savedRoutes) => {
				this.loading.set(false);
				this.savedRoutes.set(savedRoutes.body ?? []);
			},
			error: (error) => {
				this.loading.set(false);
				console.error(error);
				this.snackBar.open('Napaka pri pridobivanju podatkov.', 'OK');
				this.savedRoutes.set([]);
			},
		});
	}
}
