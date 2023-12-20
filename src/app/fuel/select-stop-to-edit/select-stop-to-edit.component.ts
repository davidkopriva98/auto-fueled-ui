import { Component, inject, Input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location, NgFor, NgIf } from '@angular/common';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Stop } from '../../entities/stop';
import { StopInsetComponent } from '../components/stop-inset/stop-inset.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-select-stop-to-edit',
	templateUrl: './select-stop-to-edit.component.html',
	styleUrls: ['./select-stop-to-edit.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		NgIf,
		MtxLoaderModule,
		NgFor,
		StopInsetComponent,
		RouterLink,
		MatSnackBarModule,
		MatBottomSheetModule,
	],
})
export class SelectStopToEditComponent implements OnInit {
	@Input() consumptionId!: number;
	@Input() vehicleId!: number;

	stops: Stop[] = [];
	loading = true;
	protected snackbar = inject(MatSnackBar);
	private location = inject(Location);
	private consumptionApi = inject(ConsumptionRestApiService);

	ngOnInit(): void {
		if (this.vehicleId && this.consumptionId) {
			this.vehicleId = +this.vehicleId;
			this.consumptionId = +this.consumptionId;

			this.getConsumptionStops();
		} else {
			console.error('Route has no vehicle or consumption id.');
			this.snackbar.open('Nekaj je bilo narobe.');
			this.location.back();
		}
	}

	private getConsumptionStops(): void {
		this.consumptionApi.getConsumptionById(this.vehicleId!, this.consumptionId!).subscribe({
			next: (value) => {
				this.stops = value.stopDtos;
				this.loading = false;
			},
			error: (err) => {
				this.location.back();
				this.snackbar.open(`Napaka med pridobivanjem tankanj (${err.status})`, 'OK');
				console.error('Error while getting consumption', err);
			},
		});
	}
}
