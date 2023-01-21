import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { Vehicle } from '../../entities/vehicle';
import { SafeUrl } from '@angular/platform-browser';

@Component({
	selector: 'app-vehicle-card',
	templateUrl: './vehicle-card.component.html',
	styleUrls: ['./vehicle-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VehicleCardComponent implements OnInit {
	@Input() vehicle?: Vehicle;
	imageUrl?: SafeUrl;

	ngOnInit(): void {
		this.imageUrl = this.vehicle?.image!;
	}
}
