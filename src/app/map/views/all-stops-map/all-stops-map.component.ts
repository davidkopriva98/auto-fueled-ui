import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

import { Stop } from '../../../entities/stop';
import { BaseComponent } from '../../../helpers/base-component';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { OpenLayersMapComponent } from '../../components/open-layers-map/open-layers-map.component';

@Component({
	selector: 'app-all-stops-map',
	templateUrl: './all-stops-map.component.html',
	styleUrls: ['./all-stops-map.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MtxLoaderModule,
		OpenLayersMapComponent,
		MatSnackBarModule,
		MatBottomSheetModule,
		AfGridComponent,
		AfNoDataComponent,
		MatProgressSpinner,
	],
	host: { class: 'selected-vehicle-page selected-vehicle-page--flex' },
})
export class AllStopsMapComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	readonly stops = signal<Stop[]>([]);
	readonly loading = signal(true);
	readonly displayError = signal<number | undefined>(undefined);

	private stopApi = inject(StopRestApiService);
	private snackbar = inject(MatSnackBar);

	constructor() {
		super();
		effect(() => {
			this.getAllStops(this.vehicleId());
		});
	}

	private getAllStops(id: number): void {
		this.stopApi.getAllStops(id).subscribe({
			next: (stops) => {
				this.stops.set(stops.filter((stop) => stop.longitude && stop.latitude));
				setTimeout(() => this.loading.set(false), 500);
			},
			error: (err: HttpErrorResponse) => {
				console.error('Error while fetching all vehicle stops', err);
				this.snackbar.open(`Napaka (${err.status}) med pridobivanjem vseh točenj goriva.`, 'OK');
				this.loading.set(false);
				this.displayError.set(err.status);
			},
		});
	}
}
