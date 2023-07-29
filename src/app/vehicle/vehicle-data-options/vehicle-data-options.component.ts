import { Component, Input, OnInit } from '@angular/core';
import { DrawerLinks } from '../../helpers/drawer-links';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Location, NgIf, NgOptimizedImage } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
	selector: 'app-vehicle-data-options',
	templateUrl: './vehicle-data-options.component.html',
	styleUrls: ['./vehicle-data-options.component.scss'],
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
		MatSnackBarModule,
		MatBottomSheetModule,
	],
})
export class VehicleDataOptionsComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;
	title?: string;
	protected readonly DrawerLinks = DrawerLinks;

	constructor(private vehicleApi: VehicleRestApiService, private location: Location, private snackbar: MatSnackBar) {}

	ngOnInit() {
		this.vehicleId = +this.vehicleId!;

		if (this.vehicleId !== undefined) {
			this.vehicleApi.getVehicle(this.vehicleId).subscribe({
				next: (response) => {
					this.title = `${response.make} ${response.model}`;
				},
			});
		} else {
			console.error('Missing vehicleId in URL.');
			this.snackbar.open('Nepopolni podatki v URL', 'OK');
			this.location.back();
		}
	}
}
