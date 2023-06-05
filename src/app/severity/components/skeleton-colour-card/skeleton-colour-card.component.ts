import { Component } from '@angular/core';
import {MatCardModule} from "@angular/material/card";

@Component({
	selector: 'app-skeleton-colour-card',
	templateUrl: './skeleton-colour-card.component.html',
	styleUrls: ['./skeleton-colour-card.component.scss'],
	standalone: true,
	imports: [MatCardModule],
})
export class SkeletonColourCardComponent {}
