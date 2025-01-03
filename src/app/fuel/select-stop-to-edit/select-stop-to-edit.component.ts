import { ChangeDetectionStrategy, Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location, NgFor, NgIf } from '@angular/common';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Stop } from '../../entities/stop';
import { StopInsetComponent } from '../components/stop-inset/stop-inset.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';

@Component({
    selector: 'app-select-stop-to-edit',
    templateUrl: './select-stop-to-edit.component.html',
    styleUrls: ['./select-stop-to-edit.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        NavBarComponent,
        NgIf,
        MtxLoaderModule,
        NgFor,
        StopInsetComponent,
        RouterLink,
        MatSnackBarModule,
        MatBottomSheetModule,
    ]
})
export class SelectStopToEditComponent extends BaseComponent {
	consumptionId = input.required<number>();
	vehicleId = input.required({ transform: (v: string) => numberAttribute(v, -1) });

	stops: Stop[] = [];
	loading = signal(true);
	protected snackbar = inject(MatSnackBar);
	private location = inject(Location);
	private consumptionApi = inject(ConsumptionRestApiService);

	constructor() {
		super();

		effect(
			() => {
				if (this.vehicleId() && this.consumptionId()) {
					this.getConsumptionStops();
					this.pageProperties.set({
						title: this.title(),
						pageMode: PageMode.SELECT_CONSUMPTION_STOP,
						mode: 'vehicle-details',
						forceHide: false,
						vehicleId: this.vehicleId(),
						consumptionId: this.consumptionId(),
					});
				}
			},
			{ allowSignalWrites: true },
		);
	}

	private getConsumptionStops(): void {
		this.consumptionApi.getConsumptionById(this.vehicleId(), this.consumptionId()).subscribe({
			next: (value) => {
				this.stops = value.stopDtos;
				this.loading.set(false);
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open(`Napaka med pridobivanjem tankanj (${err.status})`, 'OK');
				console.error('Error while getting consumption', err);
			},
		});
	}
}
