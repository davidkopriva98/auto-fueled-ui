import { ChangeDetectionStrategy, Component, inject, Input, OnInit, signal } from '@angular/core';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { Stop } from '../../entities/stop';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NgIf, NgOptimizedImage } from '@angular/common';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { OpenLayersMapComponent } from '../components/open-layers-map/open-layers-map.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';

@Component({
	selector: 'app-all-stops-map',
	templateUrl: './all-stops-map.component.html',
	styleUrls: ['./all-stops-map.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		NgIf,
		MtxLoaderModule,
		NavBarComponent,
		OpenLayersMapComponent,
		NgOptimizedImage,
		MatSnackBarModule,
		MatBottomSheetModule,
		BottomAllAppsButtonComponent,
	],
})
export class AllStopsMapComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;

	stops: Stop[] = [];
	loading = signal(true);
	displayError?: number;

	private stopApi = inject(StopRestApiService);
	private snackbar = inject(MatSnackBar);

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;

		this.stopApi.getAllStops(this.vehicleId).subscribe({
			next: (stops) => {
				this.stops = stops;
				setTimeout(() => this.loading.set(false), 500);
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching all vehicle stops', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem vseh točenj goriva.`, 'OK');
				this.loading.set(false);
				this.displayError = err.status;
			},
		});
	}
}
