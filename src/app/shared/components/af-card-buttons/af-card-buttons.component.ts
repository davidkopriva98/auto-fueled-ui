import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
	selector: 'app-af-card-buttons',
	imports: [MatAnchor, MatIcon, RouterLink, RouterLinkActive],
	templateUrl: './af-card-buttons.component.html',
	styleUrl: './af-card-buttons.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'af-card-buttons',
	},
})
export class AfCardButtonsComponent {}
