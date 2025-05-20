import { Component, effect } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { NgOptimizedImage } from '@angular/common';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BaseComponent } from '../helpers/base-component';
import { PageMode } from '../helpers/page-mode.enum';
import { AfNoDataComponent } from '../shared/components/af-no-data/af-no-data.component';

@Component({
	selector: 'app-page-not-found',
	templateUrl: './page-not-found.component.html',
	styleUrls: ['./page-not-found.component.scss'],
	imports: [NgOptimizedImage, MatButtonModule, MatBottomSheetModule, AfNoDataComponent],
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
