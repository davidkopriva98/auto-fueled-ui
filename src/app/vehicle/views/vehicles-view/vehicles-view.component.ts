import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { CookieManagerService } from '../../../services/cookie-manager.service';
import { MatButtonModule } from '@angular/material/button';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatDividerModule } from '@angular/material/divider';
import { VehicleCardComponent } from '../../components/vehicle-card/vehicle-card.component';
import { NgOptimizedImage } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BaseComponent } from '../../../helpers/base-component';
import { rxResource } from '@angular/core/rxjs-interop';
import { AfNavbarComponent } from '../../../shared/components/af-navbar/af-navbar.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { Vehicle } from '../../../entities/vehicle';
import { AfSkeletonGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-grid-cards/af-skeleton-grid-cards.component';
import { skeletonFadeOut } from '../../../shared/animations/skeleton.animations';

@Component({
	selector: 'app-vehicles-view',
	templateUrl: './vehicles-view.component.html',
	styleUrls: ['./vehicles-view.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [skeletonFadeOut],
	imports: [
		MatSidenavModule,
		MatMenuModule,
		MatIconModule,
		VehicleCardComponent,
		MatDividerModule,
		MtxLoaderModule,
		NgOptimizedImage,
		MatButtonModule,
		MatSnackBarModule,
		MatBottomSheetModule,
		AfNavbarComponent,
		AfGridComponent,
		AfCardComponent,
		AfSkeletonGridCardsComponent,
	],
	host: { class: 'page-column' },
})
export class VehiclesViewComponent extends BaseComponent {
	readonly displayError = signal<number | undefined>(undefined);
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(3, 1fr)'));
	readonly cardMargin = computed(() => (this.deviceSize.isHandset() ? 'medium' : 'extra-large'));
	readonly gridPadding = computed(() => (this.deviceSize.isHandset() ? 'large' : 'extra-large'));
	private vehiclesApi = inject(VehicleRestApiService);
	private readonly vehicleResource = rxResource({
		loader: () => this.vehiclesApi.getAllVehicles(),
	});
	readonly isLoading = this.vehicleResource.isLoading;
	private snackbar = inject(MatSnackBar);
	private cookie = inject(CookieManagerService);
	private readonly favVehicles = signal(new Set<number>());
	protected readonly vehicles = computed<Vehicle[]>(() => {
		if (
			this.vehicleResource.hasValue() &&
			this.vehicleResource.value() &&
			this.vehicleResource.value()!.status === 200
		) {
			return this.vehicleResource.value()!.body!.sort((a, b) => {
				if (this.favVehicles().has(a.id!) && !this.favVehicles().has(b.id!)) {
					return -1;
				} else if (!this.favVehicles().has(a.id!) && this.favVehicles().has(b.id!)) {
					return 1;
				} else {
					return `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`);
				}
			});
		}
		return [];
	});

	constructor() {
		super();
		this.favVehicles.set(new Set(this.cookie.favouriteVehicles));

		effect(() => {
			if (this.vehicleResource.error()) {
				const err = this.vehicleResource.error() as HttpErrorResponse;
				console.error('Error while fetching vehicles', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem vozil.`, 'OK');
				this.displayError.set(err.status);
			} else {
				this.displayError.set(undefined);
			}
		});
	}

	moveVehicle(): void {
		this.favVehicles.set(new Set(this.cookie.favouriteVehicles));
	}
}
