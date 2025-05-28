import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from '@angular/core';
import { Vehicle } from '../../../entities/vehicle';
import { SafeUrl } from '@angular/platform-browser';
import { CookieManagerService } from '../../../services/cookie-manager.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NgOptimizedImage } from '@angular/common';
import { MatRippleModule } from '@angular/material/core';
import { isChristmasTime } from '../../../helpers/christmas-time';
import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';

@Component({
	selector: 'app-vehicle-card',
	templateUrl: './vehicle-card.component.html',
	styleUrls: ['./vehicle-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatRippleModule, MatButtonModule, MatIconModule, NgOptimizedImage, AfCardComponent],
})
export class VehicleCardComponent {
	vehicle = input.required<Vehicle>();
	imageUrl = computed<SafeUrl | undefined>(() => {
		if (this.vehicle().image && this.vehicle().image != null) {
			return this.vehicle().image;
		}
		return undefined;
	});
	isFavourite = signal(false);
	changedFavourite = output<Vehicle>();
	protected readonly isChristmasTime = isChristmasTime;

	constructor(private cookie: CookieManagerService) {
		effect(() => {
			this.isFavourite.set(this.cookie.favouriteVehicles.has(this.vehicle().id!));
		});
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
