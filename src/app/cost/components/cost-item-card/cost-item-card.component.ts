import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { CostItem } from '../../entities/cost-item';

@Component({
	selector: 'app-cost-item-card',
	imports: [MatIconButton, MatIcon, AfCardComponent],
	templateUrl: './cost-item-card.component.html',
	styleUrl: './cost-item-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostItemCardComponent {
	readonly costItem = input.required<CostItem>();
	readonly detailsView = input(false);
	readonly edit = output();
	readonly delete = output();
}
