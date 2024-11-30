import { ChangeDetectionStrategy, Component, effect, inject, input, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { Trip } from '../../entities/trip';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { BasicTripCardComponent } from '../basic-trip-card/basic-trip-card.component';

@Component({
	selector: 'app-trips-popover',
	standalone: true,
	imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MtxLoader, BasicTripCardComponent],
	templateUrl: './trips-popover.component.html',
	styleUrls: ['./trips-popover.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripsPopoverComponent {
	vehicleId = input.required<number>();

	trips: WritableSignal<Trip[]> = signal([]);
	loading: WritableSignal<boolean> = signal(true);

	private vehicleApi = inject(VehicleRestApiService);

	constructor() {
		effect(() => {
			if (this.vehicleId()) {
				this.vehicleApi.getVehicleTrips(this.vehicleId()).subscribe({
					next: (trips) => {
						this.trips.set(trips.body ?? []);
						this.loading.set(false);
					},
					error: (err: HttpErrorResponse) => {
						console.error('Error while fetching all vehicle trips.', err);
						this.trips.set([]);
						this.loading.set(false);
					},
				});
			}
		});
	}
}
