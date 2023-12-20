import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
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
	stops: Stop[] = [];
	loading = true;
	protected vehicleId?: number;
	private consumptionId?: number;

	constructor(
		private route: ActivatedRoute,
		private location: Location,
		private consumptionApi: ConsumptionRestApiService,
		protected snackbar: MatSnackBar
	) {}

	ngOnInit(): void {
		this.route.paramMap.subscribe((param) => {
			if (param.has('vehicleId') && param.has('consumptionId')) {
				this.vehicleId = +param.get('vehicleId')!;
				this.consumptionId = +param.get('consumptionId')!;

				this.getConsumptionStops();
			} else {
				console.error('Route has no vehicle or consumption id.');
				this.snackbar.open('Nekaj je bilo narobe.');
				this.location.back();
			}
		});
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
