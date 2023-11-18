import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { Location, NgOptimizedImage } from '@angular/common';
import { NavBarComponent } from '../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-page-not-found',
	templateUrl: './page-not-found.component.html',
	styleUrls: ['./page-not-found.component.scss'],
	standalone: true,
	imports: [NavBarComponent, NgOptimizedImage, MatButtonModule, RouterLink, MatBottomSheetModule],
})
export class PageNotFoundComponent {
	location = inject(Location);

	navigateBack(): void {
		this.location.back();
	}
}
