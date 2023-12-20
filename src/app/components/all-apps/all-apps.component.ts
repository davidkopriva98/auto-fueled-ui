import { ChangeDetectionStrategy, Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DrawerLink } from '../../entities/drawer-link';
import { DrawerLinks } from '../../helpers/drawer-links';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '@auth0/auth0-angular';
import { redirectUrl } from '../../helpers/redirect-url';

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
export class AllAppsComponent implements OnInit {
	@Input({ required: true }) vehicleId!: number;
	@Input({ required: true }) mode!: string;
	@Input() drawer = true;

	protected links: DrawerLink[] = [];
	protected auth = inject(AuthService);
	protected readonly redirectUrl = redirectUrl;

	ngOnInit(): void {
		this.links = DrawerLinks.getLinks(this.mode, this.vehicleId);
	}
}
