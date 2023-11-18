import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TyreChange } from '../../entities/tyre-change';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgForOf, NgIf, NgOptimizedImage } from '@angular/common';
import { TyreIconComponent } from '../tyre-icon/tyre-icon.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { TyreLocationFriendlyNamePipe } from '../../pipes/tyre-location-friendly-name.pipe';

@Component({
	selector: 'app-tyre-change-card',
	templateUrl: './tyre-change-card.component.html',
	styleUrls: ['./tyre-change-card.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MatCardModule,
		MatIconModule,
		MatDividerModule,
		TyreIconComponent,
		NgIf,
		MatButtonModule,
		RouterLink,
		DateFnsPipe,
		NgForOf,
		TyreLocationFriendlyNamePipe,
		NgOptimizedImage,
	],
})
export class TyreChangeCardComponent {
	@Input({ required: true }) tyreChange!: TyreChange;
}
