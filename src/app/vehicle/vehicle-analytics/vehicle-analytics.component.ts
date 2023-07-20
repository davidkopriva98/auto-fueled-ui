import { Component, OnInit } from '@angular/core';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { Vehicle } from '../../entities/vehicle';
import { ConsumptionStatistics } from '../../entities/consumption-statistics';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { Consumption } from '../../entities/consumption';
import { DecimalPipe, Location, NgIf, NgOptimizedImage } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-vehicle-analytics',
	templateUrl: './vehicle-analytics.component.html',
	styleUrls: ['./vehicle-analytics.component.scss'],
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
	],
})
export class VehicleAnalyticsComponent implements OnInit {
	loading = true;
	vehicle?: Vehicle;
	statistics?: ConsumptionStatistics;
	minConsumption?: Consumption;
	maxConsumption?: Consumption;
	private vehicleId?: number;

	constructor(
		private consumptionApi: ConsumptionRestApiService,
		private route: ActivatedRoute,
		private vehicleApi: VehicleRestApiService,
		private location: Location,
		private snackbar: MatSnackBar
	) {}

	ngOnInit(): void {
		if (this.route.snapshot.paramMap.has('vehicleId')) {
			this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
			this.getVehicle();
		} else {
			console.error('Missing vehicleId in URL.');
			this.snackbar.open('Nepopolni podatki v URL', 'OK');
			this.location.back();
		}
	}

	private getVehicle(): void {
		this.vehicleApi.getVehicle(this.vehicleId!).subscribe({
			next: (value) => {
				this.vehicle = value;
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
		this.consumptionApi.getConsumptionStatistics(this.vehicle!.id!).subscribe({
			next: (stats) => {
				this.statistics = stats;
				this.loading = false;
			},
			error: (err) => {
				console.error('Error while fetching stats', err);
				this.snackbar.open('Napaka med pridobivanjem podatkov o vozilu', 'OK');
				this.location.back();
			},
		});
	}

	private getMinConsumption(consumptionId: number): void {
		this.consumptionApi.getConsumptionsById(this.vehicle!.id!, consumptionId).subscribe({
			next: (value) => {
				this.minConsumption = value;
			},
			error: (err) => {
				console.error('Error while fetching min consumption', err);
				this.snackbar.open('Napaka med pridobivanjem podatkov o vozilu', 'OK');
				this.location.back();
			},
		});
	}
}
