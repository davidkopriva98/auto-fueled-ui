import { Component, Input } from '@angular/core';
import { TyreChange } from '../../entities/tyre-change';
import { TyreType } from '../../helpers/tyre-type';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { TyreIconComponent } from '../tyre-icon/tyre-icon.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'app-tyre-change-card',
    templateUrl: './tyre-change-card.component.html',
    styleUrls: ['./tyre-change-card.component.scss'],
    standalone: true,
    imports: [
        MatCardModule,
        MatIconModule,
        MatDividerModule,
        TyreIconComponent,
        NgIf,
        MatButtonModule,
        RouterLink,
        DateFnsPipe,
    ],
})
export class TyreChangeCardComponent {
	@Input() tyreChange!: TyreChange;
	protected readonly TyreType = TyreType;
}
