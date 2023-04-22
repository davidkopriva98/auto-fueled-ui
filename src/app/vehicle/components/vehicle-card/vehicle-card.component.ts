import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Vehicle } from '../../../entities/vehicle';
import { SafeUrl } from '@angular/platform-browser';
import { CookieManagerService } from '../../../services/cookie-manager.service';

@Component({
	selector: 'app-vehicle-card',
	templateUrl: './vehicle-card.component.html',
	styleUrls: ['./vehicle-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VehicleCardComponent implements OnInit {
	@Input() vehicle?: Vehicle;
	imageUrl?: SafeUrl;
	isFavourite = false;
	@Output() changedFavourite = new EventEmitter<Vehicle>();

	constructor(private cookie: CookieManagerService) {}

	ngOnInit(): void {
		this.imageUrl = this.vehicle?.image!;
		this.isFavourite = this.cookie.favouriteVehicles.has(this.vehicle!.id!);
	}

	toggleFavourite(): void {
		this.isFavourite = !this.isFavourite;
		if (this.isFavourite) {
			this.cookie.addVehicleToFavourite(this.vehicle!.id!);
		} else {
			this.cookie.removeVehicleFromFavourite(this.vehicle!.id!);
		}
		this.changedFavourite.emit(this.vehicle);
	}
}
