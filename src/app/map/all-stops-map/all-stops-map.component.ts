import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Subscription } from 'rxjs';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { Stop } from '../../entities/stop';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NgIf, NgOptimizedImage } from '@angular/common';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { OpenLayersMapComponent } from '../components/open-layers-map/open-layers-map.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-all-stops-map',
	templateUrl: './all-stops-map.component.html',
	styleUrls: ['./all-stops-map.component.scss'],
	standalone: true,
	imports: [
		NgIf,
		MtxLoaderModule,
		NavBarComponent,
		OpenLayersMapComponent,
		NgOptimizedImage,
		MatSnackBarModule,
		MatBottomSheetModule,
	],
})
export class AllStopsMapComponent implements OnInit, OnDestroy {
	stops: Stop[] = [];
	loading = true;
	displayError?: number;
	private paramsSubscription?: Subscription;

	constructor(private stopApi: StopRestApiService, private route: ActivatedRoute, private snackbar: MatSnackBar) {}

	ngOnInit(): void {
		this.paramsSubscription = this.route.params.subscribe({
			next: (param: Params) => {
				this.stopApi.getAllStops(param['vehicleId']).subscribe((stops) => {
					this.stops = stops;
					setTimeout(() => (this.loading = false), 500);
				});
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching all vehicle stops', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem vseh točenj goriva.`, 'OK');
				this.loading = false;
				this.displayError = err.status;
			},
		});
	}

	ngOnDestroy(): void {
		if (this.paramsSubscription) {
			this.paramsSubscription.unsubscribe();
			this.paramsSubscription = undefined;
		}
	}
}
