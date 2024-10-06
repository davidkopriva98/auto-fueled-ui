import { ChangeDetectionStrategy, Component, effect, inject, input, signal, WritableSignal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Trip } from '../../../fuel/entities/trip';
import { TripRestApiService } from '../../services/trip-rest-api.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { LocationsComponent } from '../../../fuel/components/locations/locations.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'app-trips-popover',
	standalone: true,
	imports: [
		CommonModule,
		MatCardModule,
		NgOptimizedImage,
		LocationsComponent,
		MatButtonModule,
		MatIconModule,
		RouterLink,
	],
	templateUrl: './trips-popover.component.html',
	styleUrls: ['./trips-popover.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TripsPopoverComponent {
	vehicleId = input.required<number>();

	trips: WritableSignal<Trip[]> = signal([]);
	loading: WritableSignal<boolean> = signal(true);

	private tripApi = inject(TripRestApiService);

	constructor() {
		effect(() => {
			if (this.vehicleId()) {
				this.tripApi.getAllVehicleTrips(this.vehicleId()).subscribe({
					next: (trips) => {
						this.trips.set(trips);
						this.loading.set(false);
					},
					error: (err: HttpErrorResponse) => {
						console.error('Error while fetching all vehicle trips.');
						this.trips.set([]);
					},
				});
			}
		});
	}
}
