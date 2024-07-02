import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CostServiceItem } from '../../entities/cost-service-item';
import { TranslateServiceItemTypePipe } from '../../pipes/translate-service-item-type.pipe';

@Component({
	selector: 'app-cost-service-item-card',
	standalone: true,
	imports: [MatCard, MatIconButton, MatIcon, TranslateServiceItemTypePipe],
	templateUrl: './cost-service-item-card.component.html',
	styleUrl: './cost-service-item-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostServiceItemCardComponent {
	costServiceItem = input.required<CostServiceItem>();
}
