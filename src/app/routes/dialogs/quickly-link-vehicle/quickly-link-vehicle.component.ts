import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';

import { Vehicle } from '../../../entities/vehicle';
import { VehiclesStateService } from '../../../vehicle/services/vehicles-state.service';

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
	private vehiclesStateService = inject(VehiclesStateService);
	readonly isLoading = this.vehiclesStateService.isLoading;
	protected readonly vehicles = this.vehiclesStateService.activeVehicles;
}
