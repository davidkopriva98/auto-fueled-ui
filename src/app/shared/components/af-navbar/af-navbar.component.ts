import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from '@angular/core';
import { DeviceSizeService } from '../../../services/device-size.service';
import { MatIcon } from '@angular/material/icon';
import { MatAnchor, MatIconButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { CreateVehicleComponent } from '../../../vehicle/dialogs/create-edit-vehicle/create-vehicle/create-vehicle.component';

@Component({
	selector: 'app-af-navbar',
	imports: [MatIcon, MatIconButton, MatAnchor, RouterLink, MatMenuTrigger, MatMenu, MatMenuItem],
	templateUrl: './af-navbar.component.html',
	styleUrl: './af-navbar.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: { class: 'af-navbar', '[class.af-navbar--mobile]': 'deviceSizeService.isHandset()' },
})
export class AfNavbarComponent {
	protected deviceSizeService = inject(DeviceSizeService);
	private dialog = inject(MatDialog);

	openCreateNewVehicleDialog(): void {
		//TODO change max width based on device
		this.dialog.open(CreateVehicleComponent, { maxWidth: '80vw' });
	}
}
