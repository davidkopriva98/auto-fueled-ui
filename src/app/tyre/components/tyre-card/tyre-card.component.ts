import { Component, Input } from '@angular/core';
import { Tyre } from '../../entities/tyre';
import { TyreType } from '../../helpers/tyre-type';
import { TyreTypeFriendlyNamePipe } from '../../pipes/tyre-type-friendly-name.pipe';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { TyreIconComponent } from '../tyre-icon/tyre-icon.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';

@Component({
    selector: 'app-tyre-card',
    templateUrl: './tyre-card.component.html',
    styleUrls: ['./tyre-card.component.scss'],
    standalone: true,
    imports: [
        MatCardModule,
        MatDividerModule,
        TyreIconComponent,
        NgIf,
        MatButtonModule,
        RouterLink,
        MatIconModule,
        TyreTypeFriendlyNamePipe,
    ],
})
export class TyreCardComponent {
	@Input() tyre!: Tyre;
	protected readonly TyreType = TyreType;
}
