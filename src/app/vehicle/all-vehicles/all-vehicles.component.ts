import { ChangeDetectionStrategy, Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { Vehicle } from '../../entities/vehicle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorResponse } from '@angular/common/http';
import { CookieManagerService } from '../../services/cookie-manager.service';
import { FooterComponent } from '../../components/footer/footer.component';
import { MatButtonModule } from '@angular/material/button';
import { SkeletonVehicleCardComponent } from '../../components/skeleton-vehicle-card/skeleton-vehicle-card.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatDividerModule } from '@angular/material/divider';
import { VehicleCardComponent } from '../components/vehicle-card/vehicle-card.component';
import { NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';
import { DeviceSizeService } from '../../services/device-size.service';
import { VehicleIdName } from '../../helpers/vehicle-id-name';
import { RouteCacheService } from '../../services/route-cache.service';

@Component({
	selector: 'app-all-vehicles',
	templateUrl: './all-vehicles.component.html',
	styleUrls: ['./all-vehicles.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		NavBarComponent,
		MatSidenavModule,
		MatMenuModule,
		RouterLink,
		MatIconModule,
		NgIf,
		NgFor,
		VehicleCardComponent,
		MatDividerModule,
		MtxLoaderModule,
		SkeletonVehicleCardComponent,
		NgOptimizedImage,
		MatButtonModule,
		FooterComponent,
		MatSnackBarModule,
		MatBottomSheetModule,
		BottomAllAppsButtonComponent,
		AllAppsComponent,
	],
	animations: [LIST_ANIMATION(), ITEMS_ANIMATION],
})
export class AllVehiclesComponent implements OnInit {
	priorityVehicles: WritableSignal<Vehicle[]> = signal([]);
	normalVehicles: WritableSignal<Vehicle[]> = signal([]);
	loading: WritableSignal<boolean> = signal(true);
	resetPage: WritableSignal<boolean> = signal(false);
	displayError: WritableSignal<number | undefined> = signal<number | undefined>(undefined);

	skeletonVehicles = new Array(20);
	protected deviceSize = inject(DeviceSizeService);
	private vehiclesApi = inject(VehicleRestApiService);
	private snackbar = inject(MatSnackBar);
	private cookie = inject(CookieManagerService);
	private routeCache = inject(RouteCacheService);
	private favouriteVehicleIds?: Set<number>;

	ngOnInit(): void {
		this.routeCache.attached.subscribe((values) => {
			if (values === '_AllVehiclesComponent') {
				this.resetPage.set(true);
				setTimeout(() => this.resetPage.set(false));
			}
		});

		this.favouriteVehicleIds = this.cookie.favouriteVehicles;
		this.vehiclesApi.getAllVehicles().subscribe({
			next: (response) => {
				VehicleIdName.store(response.body ?? []);
				this.priorityVehicles.set(response.body!.filter((vehicle) => this.favouriteVehicleIds!.has(vehicle.id!)));
				this.normalVehicles.set(response.body!.filter((vehicle) => !this.favouriteVehicleIds!.has(vehicle.id!)));
				setTimeout(() => {
					this.loading.set(false);
				}, 250);
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching vehicles', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem vozil.`, 'OK');
				this.displayError.set(err.status);
				this.loading.set(false);
			},
		});
	}

	moveVehicle(vehicle: Vehicle): void {
		this.favouriteVehicleIds = this.cookie.favouriteVehicles;
		if (this.favouriteVehicleIds.has(vehicle.id!)) {
			this.priorityVehicles.update((old) => {
				old.push(vehicle);
				return old;
			});
			this.normalVehicles.set(
				this.normalVehicles()
					.filter((arrayVehicle) => arrayVehicle.id !== vehicle.id)
					.sort((a, b) => `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`)),
			);
		} else {
			this.normalVehicles.update((old) => {
				old.push(vehicle);
				return old;
			});
			this.priorityVehicles.set(
				this.priorityVehicles()
					.filter((arrayVehicle) => arrayVehicle.id !== vehicle.id)
					.sort((a, b) => `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`)),
			);
		}
	}
}
