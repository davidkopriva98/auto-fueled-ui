import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DrawerLink } from '../../entities/drawer-link';
import { DrawerLinks } from '../../helpers/drawer-links';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '@auth0/auth0-angular';
import { redirectUrl } from '../../helpers/redirect-url';
import { DeviceSizeService } from '../../services/device-size.service';

@Component({
	selector: 'app-all-apps',
	standalone: true,
	imports: [
		CommonModule,
		MatCardModule,
		RouterLink,
		NgOptimizedImage,
		MatButtonModule,
		MatIconModule,
		RouterLinkActive,
	],
	templateUrl: './all-apps.component.html',
	styleUrls: ['./all-apps.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllAppsComponent {
	vehicleId = input.required<number>();
	mode = input.required<string>();
	drawer = input<boolean>(true);

	protected links = signal<DrawerLink[]>([]);
	protected homeLink = signal<DrawerLink | undefined>(undefined);
	protected editVehicleLink = signal<DrawerLink | undefined>(undefined);

	protected auth = inject(AuthService);
	protected deviceSize = inject(DeviceSizeService);
	protected readonly redirectUrl = redirectUrl;

	constructor() {
		effect(
			() => {
				this.links.set(DrawerLinks.getLinks(this.mode(), this.vehicleId()));
				this.homeLink.set(DrawerLinks.getAllVehiclesDrawerLink(this.mode()));
				this.editVehicleLink.set(DrawerLinks.getEditVehicleDrawerLink(this.mode(), this.vehicleId()));
			},
			{ allowSignalWrites: true },
		);
	}
}
