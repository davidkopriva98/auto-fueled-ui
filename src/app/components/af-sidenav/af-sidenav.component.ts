import { NgOptimizedImage } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDivider, MatListItem, MatListItemIcon, MatListItemTitle, MatNavList } from '@angular/material/list';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { getTime, parseISO } from 'date-fns';

import packageJson from '../../../../package.json';
import { environment } from '../../../environments/environment';
import { SelectedVehicleService } from '../../selected-vehicle/services/selected-vehicle.service';
import { InfoRestApiService } from '../../services/api/info-rest-api.service';
import { DeviceSizeService } from '../../services/device-size.service';
import { DesiredDialogWidth } from '../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../shared/services/af-dialog.service';
import { AfSidenavService } from '../../shared/services/af-sidenav.service';
import { CreateVehicleComponent } from '../../vehicle/dialogs/create-edit-vehicle/create-vehicle/create-vehicle.component';
import { EditVehicleComponent } from '../../vehicle/dialogs/create-edit-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleRestApiService } from '../../vehicle/services/vehicle-rest-api.service';
import { VehiclesStateService } from '../../vehicle/services/vehicles-state.service';

@Component({
	selector: 'app-af-sidenav',
	templateUrl: './af-sidenav.component.html',
	styleUrl: './af-sidenav.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		RouterLink,
		RouterLinkActive,
		MatNavList,
		MatListItem,
		MatListItemIcon,
		MatListItemTitle,
		MatIcon,
		MatIconButton,
		MatDivider,
		NgOptimizedImage,
	],
})
export class AfSidenavComponent {
	protected readonly deviceSize = inject(DeviceSizeService);
	protected readonly sidenavService = inject(AfSidenavService);
	protected readonly frontVersion = packageJson.version;
	protected readonly environment = environment;
	private selectedVehicleService = inject(SelectedVehicleService);
	readonly vehicleImage = computed(() =>
		this.selectedVehicleService.vehicleId() ? `vehicle/${this.selectedVehicleService.vehicleId()}/image` : undefined,
	);
	readonly vehicleVersion = computed(() =>
		this.selectedVehicleService.vehicle() ? getTime(parseISO(this.selectedVehicleService.vehicle()!.modifiedAt!)) : 0,
	);

	protected readonly selectedVehicle = this.selectedVehicleService.vehicle;
	private readonly afDialog = inject(AfDialogService);
	private readonly vehiclesStateService = inject(VehiclesStateService);
	private readonly vehicleApi = inject(VehicleRestApiService);
	private readonly snackbar = inject(MatSnackBar);
	private readonly router = inject(Router);
	private readonly infoApi = inject(InfoRestApiService);
	protected readonly backVersion = httpResource.text(() => this.infoApi.getInfoUrl);

	onNavigate(): void {
		if (this.deviceSize.isMaxMedium()) {
			this.sidenavService.close();
		}
	}

	openCreateNewVehicleDialog(): void {
		this.afDialog
			.openDialog(CreateVehicleComponent, undefined, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.subscribe((result) => {
				if (result) {
					this.vehiclesStateService.refresh();
				}
			});
		this.onNavigate();
	}

	openEditVehicleDialog(): void {
		const vehicleId = this.selectedVehicleService.vehicleId();
		if (!vehicleId) return;

		this.afDialog
			.openDialog(EditVehicleComponent, { data: vehicleId }, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.subscribe((result) => {
				if (result) {
					this.vehiclesStateService.refresh();
				}
			});
		this.onNavigate();
	}

	toggleArchive(): void {
		const vehicle = this.selectedVehicle();
		if (!vehicle) return;

		this.vehicleApi.patchVehicleArchived(vehicle.id!, !vehicle.archived).subscribe({
			next: (updatedVehicle) => {
				const isArchived = updatedVehicle.archived;
				this.snackbar.open(isArchived ? 'Vozilo uspešno arhivirano.' : 'Vozilo uspešno aktivirano.', 'OK');
				this.vehiclesStateService.refresh();
				if (isArchived) {
					void this.router.navigate(['/']);
				}
			},
			error: (err) => {
				this.snackbar.open('Napaka pri posodabljanju vozila.', 'OK');
				console.error(err);
			},
		});
		this.onNavigate();
	}
}
