import { Component, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgOptimizedImage } from '@angular/common';
import { NavBarComponent } from '../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BaseComponent } from '../helpers/base-component';
import { PageMode } from '../helpers/page-mode.enum';

@Component({
	selector: 'app-page-not-found',
	templateUrl: './page-not-found.component.html',
	styleUrls: ['./page-not-found.component.scss'],
	standalone: true,
	imports: [NavBarComponent, NgOptimizedImage, MatButtonModule, RouterLink, MatBottomSheetModule],
})
export class PageNotFoundComponent extends BaseComponent {
	constructor() {
		super();

		effect(
			() => {
				this.pageProperties.set({
					title: 'Napaka',
					pageMode: PageMode.NOT_FOUND,
					mode: 'all-vehicles',
					forceHide: false,
					vehicleId: -1,
				});
			},
			{ allowSignalWrites: true },
		);
	}
}
