import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, ViewEncapsulation } from '@angular/core';
import { DeviceSizeService } from '../../services/device-size.service';
import { MatIcon } from '@angular/material/icon';
import { MatAnchor, MatButton, MatIconAnchor, MatIconButton } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { CreateVehicleComponent } from '../../vehicle/dialogs/create-edit-vehicle/create-vehicle/create-vehicle.component';
import { InfoRestApiService } from '../../services/api/info-rest-api.service';
import packageJson from '../../../../package.json';
import { rxResource } from '@angular/core/rxjs-interop';
import { AfNavbarService } from '../../shared/services/af-navbar.service';
import { AfDialogService } from '../../shared/services/af-dialog.service';
import { DesiredDialogWidth } from '../../shared/enums/desired-dialog-width';
import { EditVehicleComponent } from '../../vehicle/dialogs/create-edit-vehicle/edit-vehicle/edit-vehicle.component';
import { Location } from '@angular/common';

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
	private afDialog = inject(AfDialogService);
	private infoApi = inject(InfoRestApiService);
	protected navLocation = inject(Location);
	protected readonly backVersion = rxResource({
		loader: () => this.infoApi.getInfo(),
	});

	openCreateNewVehicleDialog(): void {
		this.afDialog.openDialog(CreateVehicleComponent, undefined, DesiredDialogWidth.EIGHTY);
	}

	openEditVehicleDialog(): void {
		this.afDialog.openDialog(EditVehicleComponent, { data: this.selectedVehicleId() }, DesiredDialogWidth.EIGHTY);
	}
}
