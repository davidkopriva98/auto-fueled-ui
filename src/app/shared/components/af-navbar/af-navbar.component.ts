import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, ViewEncapsulation } from '@angular/core';
import { DeviceSizeService } from '../../../services/device-size.service';
import { MatIcon } from '@angular/material/icon';
import { MatAnchor, MatButton, MatIconAnchor, MatIconButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { CreateVehicleComponent } from '../../../vehicle/dialogs/create-edit-vehicle/create-vehicle/create-vehicle.component';
import { InfoRestApiService } from '../../../services/api/info-rest-api.service';
import packageJson from '../../../../../package.json';
import { rxResource } from '@angular/core/rxjs-interop';
import { AfNavbarService } from '../../services/af-navbar.service';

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
	location = input<string>();
	backToHome = input(false, { transform: booleanAttribute });
	backToPrev = input(false, { transform: booleanAttribute });
	shortLogo = input(false, { transform: booleanAttribute });
	saveButton = input(false, { transform: booleanAttribute });

	protected deviceSizeService = inject(DeviceSizeService);
	protected afNavbar = inject(AfNavbarService);
	protected readonly frontVersion = packageJson.version;
	private dialog = inject(MatDialog);
	private infoApi = inject(InfoRestApiService);
	protected readonly backVersion = rxResource({
		loader: () => this.infoApi.getInfo(),
	});

	openCreateNewVehicleDialog(): void {
		//TODO change max width based on device
		this.dialog.open(CreateVehicleComponent, { maxWidth: '80vw' });
	}
}
