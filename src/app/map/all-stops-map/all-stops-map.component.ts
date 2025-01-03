import { ChangeDetectionStrategy, Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { Stop } from '../../entities/stop';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NgOptimizedImage } from '@angular/common';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { OpenLayersMapComponent } from '../components/open-layers-map/open-layers-map.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';

@Component({
    selector: 'app-all-stops-map',
    templateUrl: './all-stops-map.component.html',
    styleUrls: ['./all-stops-map.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        MtxLoaderModule,
        NavBarComponent,
        OpenLayersMapComponent,
        NgOptimizedImage,
        MatSnackBarModule,
        MatBottomSheetModule,
        BottomAllAppsButtonComponent,
    ]
})
export class AllStopsMapComponent extends BaseComponent {
	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	stops: Stop[] = [];
	loading = signal(true);
	displayError?: number;

	private stopApi = inject(StopRestApiService);
	private snackbar = inject(MatSnackBar);

	constructor() {
		super();
		effect(
			() => {
				this.getAllStops(this.vehicleId());
				this.pageProperties.set({
					vehicleId: this.vehicleId(),
					pageMode: PageMode.MAP_OF_STOPS,
					mode: 'vehicle-details',
					forceHide: false,
					title: this.title(),
				});
			},
			{ allowSignalWrites: true },
		);
	}

	private getAllStops(id: number): void {
		this.stopApi.getAllStops(id).subscribe({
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
