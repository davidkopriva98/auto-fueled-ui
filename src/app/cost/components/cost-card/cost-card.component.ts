import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Cost } from '../../entities/cost';
import { RouterLink } from '@angular/router';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { MatIcon } from '@angular/material/icon';
import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { CostImageService } from '../../services/cost-image.service';
import { AfCardWithDotComponent } from '../../../shared/components/af-card-with-dot/af-card-with-dot.component';
import { AfMarginPaddingPropertiesDirective } from '../../../shared/directives/af-margin-padding-properties.directive';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';

@Component({
	selector: 'app-cost-card',
	imports: [
		RouterLink,
		DateFnsPipe,
		MatIcon,
		NgOptimizedImage,
		TitleCasePipe,
		AfCardWithDotComponent,
		AfLabelValueComponent,
	],
	templateUrl: './cost-card.component.html',
	styleUrl: './cost-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CostCardComponent extends AfMarginPaddingPropertiesDirective {
	readonly odd = input.required<boolean>();
	readonly cost = input.required<Cost>();
	readonly circlePosition = input<'left' | 'right' | undefined>(undefined);
	readonly displayAsService = input<boolean>(false);

	protected costImage = inject(CostImageService);
}
