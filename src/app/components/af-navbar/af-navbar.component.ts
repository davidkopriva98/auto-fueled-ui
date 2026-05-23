import { Location } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { MatAnchor, MatButton, MatIconAnchor, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';

import packageJson from '../../../../package.json';
import { environment } from '../../../environments/environment';
import { Vehicle } from '../../entities/vehicle';
import { InfoRestApiService } from '../../services/api/info-rest-api.service';
import { DeviceSizeService } from '../../services/device-size.service';
import { DesiredDialogWidth } from '../../shared/enums/desired-dialog-width';
import { AfDialogService } from '../../shared/services/af-dialog.service';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { CreateVehicleComponent } from '../../vehicle/dialogs/create-edit-vehicle/create-vehicle/create-vehicle.component';
import { EditVehicleComponent } from '../../vehicle/dialogs/create-edit-vehicle/edit-vehicle/edit-vehicle.component';
import { VehicleRestApiService } from '../../vehicle/services/vehicle-rest-api.service';
import { VehiclesStateService } from '../../vehicle/services/vehicles-state.service';

@Component({
	selector: 'app-af-navbar',
	imports: [
		MatIcon,
		MatIconButton,
		MatAnchor,
		RouterLink,
		MatMenuTrigger,
		MatMenu,
		MatMenuItem,
		MatIconAnchor,
		MatButton,
	],
	templateUrl: './af-navbar.component.html',
	styleUrl: './af-navbar.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: { class: 'af-navbar', '[class.af-navbar--mobile]': 'deviceSizeService.isHandset()' },
})
export class AfNavbarComponent {
	readonly selectedVehicleId = input<number>();
	readonly location = input<string>();
	readonly backToHome = input(false, { transform: booleanAttribute });
	readonly backToPrev = input(false, { transform: booleanAttribute });
	readonly shortLogo = input(false, { transform: booleanAttribute });
	readonly saveButton = input(false, { transform: booleanAttribute });
	readonly vehiclesButton = input(true, { transform: booleanAttribute });

	protected deviceSizeService = inject(DeviceSizeService);
	protected afNavbar = inject(AfNavbarService);
	protected readonly frontVersion = packageJson.version;
	protected navLocation = inject(Location);
	protected readonly environment = environment;
	private afDialog = inject(AfDialogService);
	private infoApi = inject(InfoRestApiService);
	protected readonly backVersion = httpResource.text(() => this.infoApi.getInfoUrl);
	private vehicleApi = inject(VehicleRestApiService);
	private router = inject(Router);
	private snackbar = inject(MatSnackBar);
	private vehiclesStateService = inject(VehiclesStateService);

	protected readonly vehicle = computed<Vehicle | undefined>(() => {
		const id = this.selectedVehicleId();
		if (!id) return undefined;
		return this.vehiclesStateService.allVehicles().find((v) => v.id === id);
	});

	protected readonly title = computed(() => {
		const loc = this.location();
		if (loc) return loc;
		const veh = this.vehicle();
		if (veh) return `${veh.make} ${veh.model}`;
		return '';
	});

	toggleArchive(): void {
		const vehicle = this.vehicle();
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
	}

	openEditVehicleDialog(): void {
		this.afDialog
			.openDialog(EditVehicleComponent, { data: this.selectedVehicleId() }, DesiredDialogWidth.EIGHTY)
			.afterClosed()
			.subscribe((result) => {
				if (result) {
					this.vehiclesStateService.refresh();
				}
			});
	}
}
