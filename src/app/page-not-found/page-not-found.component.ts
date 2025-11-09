import { Component } from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';

import { BaseComponent } from '../helpers/base-component';
import { AfNoDataComponent } from '../shared/components/af-no-data/af-no-data.component';

@Component({
	selector: 'app-page-not-found',
	templateUrl: './page-not-found.component.html',
	styleUrls: ['./page-not-found.component.scss'],
	imports: [MatButtonModule, MatBottomSheetModule, AfNoDataComponent],
})
export class PageNotFoundComponent extends BaseComponent {
	constructor() {
		super();
	}
}
