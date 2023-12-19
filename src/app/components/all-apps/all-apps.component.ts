import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { DrawerLink } from '../../entities/drawer-link';
import { DrawerLinks } from '../../helpers/drawer-links';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '@auth0/auth0-angular';
import { redirectUrl } from '../../helpers/redirect-url';

@Component({
	selector: 'app-all-apps',
	standalone: true,
	imports: [CommonModule, MatCardModule, RouterLink, NgOptimizedImage, MatButtonModule, MatIconModule],
	templateUrl: './all-apps.component.html',
	styleUrls: ['./all-apps.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllAppsComponent implements OnInit {
	protected links: DrawerLink[] = [];
	protected auth = inject(AuthService);
	protected readonly redirectUrl = redirectUrl;
	private data = inject<{ mode: string; vehicleId: number }>(MAT_BOTTOM_SHEET_DATA);
	private router = inject(Router);
	private bottomSheet = inject(MatBottomSheetRef);

	constructor() {
		this.router.events
			.pipe(
				takeUntilDestroyed(),
				filter((event) => event instanceof NavigationStart),
				filter(() => !!this.bottomSheet)
			)
			.subscribe(() => this.bottomSheet.dismiss());
	}

	ngOnInit(): void {
		this.links = DrawerLinks.getLinks(this.data.mode, this.data.vehicleId);
	}
}
