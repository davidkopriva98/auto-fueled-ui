import { Location } from '@angular/common';
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	inject,
	input,
	ViewEncapsulation,
} from '@angular/core';
import { MatAnchor, MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { Vehicle } from '../../entities/vehicle';
import { DeviceSizeService } from '../../services/device-size.service';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { AfSidenavService } from '../../shared/services/af-sidenav.service';
import { VehiclesStateService } from '../../vehicle/services/vehicles-state.service';

@Component({
	selector: 'app-af-navbar',
	imports: [MatIcon, MatIconButton, MatAnchor, RouterLink, MatButton],
	templateUrl: './af-navbar.component.html',
	styleUrl: './af-navbar.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-navbar',
		'[class.af-navbar--mobile]': 'deviceSizeService.isHandset()',
		'[class.af-navbar--hide]': 'collapseNavbar()',
	},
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
	readonly collapseNavbar = computed(() => !this.deviceSizeService.isMaxMedium());
	protected afNavbar = inject(AfNavbarService);
	protected sidenavService = inject(AfSidenavService);
	protected navLocation = inject(Location);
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
}
