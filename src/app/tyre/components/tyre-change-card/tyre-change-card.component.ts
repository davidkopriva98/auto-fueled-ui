import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';
import { AfCardWithDotComponent } from '../../../shared/components/af-card-with-dot/af-card-with-dot.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfMarginPaddingPropertiesDirective } from '../../../shared/directives/af-margin-padding-properties.directive';
import { TyreChange } from '../../entities/tyre-change';

@Component({
	selector: 'app-tyre-change-card',
	templateUrl: './tyre-change-card.component.html',
	styleUrls: ['./tyre-change-card.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MatCardModule,
		MatIconModule,
		MatDividerModule,
		MatButtonModule,
		RouterLink,
		DateFnsPipe,
		AfCardWithDotComponent,
		AfLabelValueComponent,
	],
})
export class TyreChangeCardComponent extends AfMarginPaddingPropertiesDirective {
	readonly tyreChange = input.required<TyreChange>();
	protected selectedVehicleService = inject(SelectedVehicleService);
	readonly odd = input.required<boolean>();
	readonly circlePosition = input<'left' | 'right' | undefined>(undefined);

	readonly fromTo = computed(() => {
		const fromToSet = new Set<string>();
		this.tyreChange().tyreChangeDetails?.forEach((tyreChange) => {
			fromToSet.add(
				`${tyreChange.fromTyre.make} ${tyreChange.fromTyre.model} -> ${tyreChange.toTyre.make} ${tyreChange.toTyre.model}`,
			);
		});
		return fromToSet;
	});
}
