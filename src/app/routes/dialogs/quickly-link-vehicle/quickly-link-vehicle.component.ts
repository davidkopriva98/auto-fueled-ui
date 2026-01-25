import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';

import { Vehicle } from '../../../entities/vehicle';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';

@Component({
	selector: 'app-quickly-link-vehicle',
	imports: [
		MatDialogTitle,
		MatButton,
		MatDialogActions,
		MatDialogContent,
		MatProgressSpinner,
		MatDialogClose,
		FormsModule,
		MatRadioButton,
		MatRadioGroup,
	],
	templateUrl: './quickly-link-vehicle.component.html',
	styleUrl: './quickly-link-vehicle.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuicklyLinkVehicleComponent {
	readonly selectedVehicle = signal<Vehicle | undefined>(undefined);
	private vehiclesApi = inject(VehicleRestApiService);
	private readonly vehicleResource = httpResource<Vehicle[]>(() => this.vehiclesApi.getAllBasicVehiclesUrl);
	readonly isLoading = this.vehicleResource.isLoading;
	protected readonly vehicles = computed<Vehicle[]>(() => {
		if (this.vehicleResource.hasValue() && this.vehicleResource.value() && this.vehicleResource.statusCode() === 200) {
			return this.vehicleResource.value();
		}
		return [];
	});
}
