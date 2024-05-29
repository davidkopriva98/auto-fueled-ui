import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Cost } from '../../entities/cost';
import { MatCard } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { MatIcon } from '@angular/material/icon';
import { NgOptimizedImage, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { CostImageService } from '../../services/cost-image.service';

@Component({
	selector: 'app-cost-card',
	standalone: true,
	imports: [MatCard, RouterLink, DateFnsPipe, MatIcon, NgOptimizedImage, UpperCasePipe, TitleCasePipe],
	templateUrl: './cost-card.component.html',
	styleUrl: './cost-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostCardComponent {
	cost = input.required<Cost>();
	circlePosition = input<'left' | 'right' | undefined>(undefined);
	displayAsService = input<boolean>(false);

	protected costImage = inject(CostImageService);
}
