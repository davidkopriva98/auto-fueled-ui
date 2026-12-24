import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { getTime, parseISO } from 'date-fns';

import { Vehicle } from '../../../entities/vehicle';
import { CookieManagerService } from '../../../services/cookie-manager.service';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { isTwinkleLightsActive } from '../../../shared/holiday/holiday-season';

@Component({
	selector: 'app-vehicle-card',
	templateUrl: './vehicle-card.component.html',
	styleUrls: ['./vehicle-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatRippleModule, MatButtonModule, MatIconModule, NgOptimizedImage, AfCardComponent],
})
export class VehicleCardComponent {
	readonly vehicle = input.required<Vehicle>();
	readonly vehicleImage = computed(() => `vehicle/${this.vehicle().id}/image`);
	readonly vehicleVersion = computed(() => getTime(parseISO(this.vehicle().modifiedAt!)));
	readonly isFavourite = signal(false);
	readonly changedFavourite = output<Vehicle>();
	readonly imageFailedToLoad = signal(false);
	protected readonly isChristmasTime = isTwinkleLightsActive;
	private cookie = inject(CookieManagerService);

	constructor() {
		effect(() => {
			this.isFavourite.set(this.cookie.favouriteVehicles.has(this.vehicle().id!));
		});
	}

	onImageError() {
		this.imageFailedToLoad.set(true);
	}

	toggleFavourite(): void {
		this.isFavourite.set(!this.isFavourite());
		if (this.isFavourite()) {
			this.cookie.addVehicleToFavourite(this.vehicle().id!);
		} else {
			this.cookie.removeVehicleFromFavourite(this.vehicle().id!);
		}
		this.changedFavourite.emit(this.vehicle());
	}
}
