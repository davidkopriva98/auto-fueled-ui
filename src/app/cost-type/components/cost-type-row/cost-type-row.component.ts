import { TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';

import { CostType } from '../../entities/cost-type';

@Component({
	selector: 'app-cost-type-row',
	imports: [MatCardModule, MatIcon, MatIconButton, TitleCasePipe],
	templateUrl: './cost-type-row.component.html',
	styleUrl: './cost-type-row.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostTypeRowComponent {
	costType = input.required<CostType>();
	edit = output();
	delete = output();
}
