import { ChangeDetectionStrategy, Component, EventEmitter, input, Output } from '@angular/core';
import { CostType } from '../../entities/cost-type';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { TitleCasePipe } from '@angular/common';

@Component({
	selector: 'app-cost-type-row',
	standalone: true,
	imports: [MatCardModule, MatIcon, MatIconButton, TitleCasePipe],
	templateUrl: './cost-type-row.component.html',
	styleUrl: './cost-type-row.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostTypeRowComponent {
	costType = input.required<CostType>();
	@Output() edit = new EventEmitter<unknown>();
	@Output() delete = new EventEmitter<unknown>();
}
