import { Component, OnInit } from '@angular/core';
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

@Component({
	selector: 'app-all-vehicles',
	templateUrl: './all-vehicles.component.html',
	styleUrls: ['./all-vehicles.component.scss'],
	standalone: true,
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
	],
})
export class AllVehiclesComponent implements OnInit {
	priorityVehicles: Vehicle[] = [];
	normalVehicles: Vehicle[] = [];
	loading = true;
	displayError?: number;

	skeletonVehicles = new Array(20);

	private favouriteVehicleIds?: Set<number>;

	constructor(
		private vehiclesApi: VehicleRestApiService,
		private snackbar: MatSnackBar,
		private cookie: CookieManagerService
	) {}

	ngOnInit(): void {
		this.favouriteVehicleIds = this.cookie.favouriteVehicles;
		this.vehiclesApi.getAllVehicles().subscribe({
			next: (response) => {
				setTimeout(() => {
					this.loading = false;
				}, 250);
				this.priorityVehicles = response.filter((vehicle) => this.favouriteVehicleIds!.has(vehicle.id!));
				this.normalVehicles = response.filter((vehicle) => !this.favouriteVehicleIds!.has(vehicle.id!));
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching vehicles', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem vozil.`, 'OK');
				this.loading = false;
				this.displayError = err.status;
			},
		});
	}

	moveVehicle(vehicle: Vehicle): void {
		this.favouriteVehicleIds = this.cookie.favouriteVehicles;
		if (this.favouriteVehicleIds.has(vehicle.id!)) {
			this.priorityVehicles.push(vehicle);
			this.normalVehicles = this.normalVehicles.filter((arrayVehicle) => arrayVehicle.id !== vehicle.id);
		} else {
			this.normalVehicles.push(vehicle);
			this.priorityVehicles = this.priorityVehicles.filter((arrayVehicle) => arrayVehicle.id !== vehicle.id);
		}
		this.normalVehicles.sort((a, b) => {
			return `${a.make} ${a.model}`.localeCompare(`${b.make} ${b.model}`);
		});
	}
}
