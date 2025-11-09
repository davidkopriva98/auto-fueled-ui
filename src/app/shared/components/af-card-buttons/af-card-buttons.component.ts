import { ChangeDetectionStrategy, Component, computed, inject, signal, ViewEncapsulation } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { take } from 'rxjs';

import { DeviceSizeService } from '../../../services/device-size.service';

@Component({
	selector: 'app-af-card-buttons',
	imports: [MatAnchor, MatIcon, RouterLink, RouterLinkActive, MatButton, MatMenu, MatMenuItem, MatMenuTrigger],
	templateUrl: './af-card-buttons.component.html',
	styleUrl: './af-card-buttons.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-card-buttons',
		'[class.no-gap]': 'deviceSize.isHandset()',
	},
})
export class AfCardButtonsComponent {
	protected deviceSize = inject(DeviceSizeService);
	private router = inject(Router);
	private activatedRoute = inject(ActivatedRoute);
	private readonly currentFirstChildRoute = signal('');
	readonly currentFirstChildRouteButtonPreview = computed<string>(() => {
		switch (this.currentFirstChildRoute()) {
			case 'fuel':
				return 'Poraba';
			case 'cost':
				return 'Stroški';
			case 'service':
				return 'Servisi';
			case 'tyre':
				return 'Gume';
			case 'map':
				return 'Zemljevid';
			case 'chart':
				return 'Grafi';
			case 'analytics':
				return 'Statistika';
			case 'severity':
				return 'Barve';
			default:
				return '';
		}
	});

	constructor() {
		this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
			if (event instanceof NavigationEnd) {
				this.activatedRoute.firstChild?.url
					.pipe(take(1))
					.subscribe((value) => this.currentFirstChildRoute.set(value.at(0)?.path ?? ''));
			}
		});
	}
}
