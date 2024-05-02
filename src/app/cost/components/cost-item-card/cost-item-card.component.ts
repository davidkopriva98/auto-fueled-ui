import { ChangeDetectionStrategy, Component, EventEmitter, input, Output } from '@angular/core';
import { CostItem } from '../../entities/cost-item';
import { MatCard } from '@angular/material/card';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-cost-item-card',
	standalone: true,
	imports: [MatCard, MatIconButton, MatIcon],
	templateUrl: './cost-item-card.component.html',
	styleUrl: './cost-item-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostItemCardComponent {
	costItem = input.required<CostItem>();
	detailsView = input(false);
	@Output() edit = new EventEmitter<unknown>();
	@Output() delete = new EventEmitter<unknown>();
}
