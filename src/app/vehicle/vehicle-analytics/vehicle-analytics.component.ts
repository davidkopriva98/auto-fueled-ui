import {
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	inject,
	input,
	Signal,
	signal,
	WritableSignal,
} from '@angular/core';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { Vehicle } from '../../entities/vehicle';
import { ConsumptionStatistics } from '../../entities/consumption-statistics';
import { RouterLink } from '@angular/router';
import { VehicleRestApiService } from '../services/vehicle-rest-api.service';
import { DecimalPipe, Location, NgIf, NgOptimizedImage } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SidenavCachedClass } from '../../helpers/sidenav-cached.class';

@Component({
	selector: 'app-vehicle-analytics',
	templateUrl: './vehicle-analytics.component.html',
	styleUrls: ['./vehicle-analytics.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	standalone: true,
	imports: [
		NavBarComponent,
		NgIf,
		MtxLoaderModule,
		MatIconModule,
		MatDividerModule,
		RouterLink,
		MatCardModule,
		NgOptimizedImage,
		DecimalPipe,
		MatSnackBarModule,
		MatBottomSheetModule,
		BottomAllAppsButtonComponent,
		AllAppsComponent,
		MatSidenavModule,
	],
})
export class VehicleAnalyticsComponent extends SidenavCachedClass {
	vehicle: WritableSignal<Vehicle | undefined> = signal(undefined);
	statistics: WritableSignal<ConsumptionStatistics | undefined> = signal(undefined);
	loading: Signal<boolean> = computed(() => this.vehicle() == undefined || this.statistics() == undefined);
	protected vehicleId = input.required({ transform: (value: string) => Number.parseInt(value) });
	protected override pageTitle = input.required<string>({ alias: 'title' });
	private consumptionApi = inject(ConsumptionRestApiService);
	private vehicleApi = inject(VehicleRestApiService);
	private location = inject(Location);
	private snackbar = inject(MatSnackBar);

	constructor() {
		super();

		effect(() => {
			if (this.vehicleId() !== undefined) {
				this.getVehicle();
			} else {
				console.error('Missing vehicleId in URL.');
				this.snackbar.open('Nepopolni podatki v URL', 'OK');
				this.location.back();
			}
		});
	}

	private getVehicle(): void {
		this.vehicleApi.getVehicle(this.vehicleId()).subscribe({
			next: (value) => {
				this.vehicle.set(value);
				this.getConsumptionStatistics();
			},
			error: (err) => {
				console.error('Error while fetching vehicle', err);
				this.snackbar.open('Napaka med pridobivanjem podatkov o vozilu', 'OK');
				this.location.back();
			},
		});
	}

	private getConsumptionStatistics(): void {
		this.consumptionApi.getConsumptionStatistics(this.vehicle()!.id!).subscribe({
			next: (stats) => {
				this.statistics.set(stats);
			},
			error: (err) => {
				console.error('Error while fetching stats', err);
				this.snackbar.open('Napaka med pridobivanjem podatkov o vozilu', 'OK');
				this.location.back();
			},
		});
	}
}
