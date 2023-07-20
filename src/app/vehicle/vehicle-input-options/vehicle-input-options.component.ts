import { Component, OnInit } from '@angular/core';
import { DrawerLinks } from '../../helpers/drawer-links';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { NgIf, NgOptimizedImage } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-vehicle-input-options',
	templateUrl: './vehicle-input-options.component.html',
	styleUrls: ['./vehicle-input-options.component.scss'],
	standalone: true,
	imports: [
		NavBarComponent,
		MatSidenavModule,
		NgIf,
		MatMenuModule,
		RouterLink,
		MatIconModule,
		MatDividerModule,
		MatCardModule,
		NgOptimizedImage,
		MatBottomSheetModule,
	],
})
export class VehicleInputOptionsComponent implements OnInit {
	title?: string;
	vehicleId?: number;
	protected readonly DrawerLinks = DrawerLinks;

	constructor(private vehicleApi: VehicleRestApiService, private route: ActivatedRoute) {}

	ngOnInit() {
		this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;

		this.vehicleApi.getVehicle(this.vehicleId).subscribe({
			next: (response) => {
				this.title = `${response.make} ${response.model}`;
			},
		});
	}
}
