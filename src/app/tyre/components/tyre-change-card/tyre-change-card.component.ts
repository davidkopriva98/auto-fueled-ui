import { ChangeDetectionStrategy, Component, input, signal, WritableSignal } from '@angular/core';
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
import { LabelManageComponent } from '../../../components/label-manage/label-manage.component';
import { ITEMS_ANIMATION, LIST_ANIMATION_WITH_LEAVE } from '../../../animations/list-items.animation';

@Component({
    selector: 'app-tyre-change-card',
    templateUrl: './tyre-change-card.component.html',
    styleUrls: ['./tyre-change-card.component.scss'],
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
        LabelManageComponent,
    ],
    animations: [LIST_ANIMATION_WITH_LEAVE(), ITEMS_ANIMATION]
})
export class TyreChangeCardComponent {
	showChangeDetails: WritableSignal<boolean> = signal(false);
	tyreChange = input.required<TyreChange>();

	toggleChangeDetails(show: boolean): void {
		this.showChangeDetails.set(show);
	}
}
