import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { MatFabAnchor, MatFabButton, MatMiniFabAnchor, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { BaseComponent } from '../../../helpers/base-component';
import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';
import { skeletonFadeIn, skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfSkeletonSpecialGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-special-grid-cards/af-skeleton-special-grid-cards.component';
import { isTwinkleLightsActive } from '../../../shared/holiday/holiday-season';
import { TyreChangeCardComponent } from '../../components/tyre-change-card/tyre-change-card.component';
import { TyreChange } from '../../entities/tyre-change';
import { TyreChangeRestApiService } from '../../services/tyre-change-rest-api.service';

@Component({
	selector: 'app-tyre-changes-view',
	imports: [
		AfGridComponent,
		AfNoDataComponent,
		AfSkeletonSpecialGridCardsComponent,
		MatIcon,
		NgOptimizedImage,
		TyreChangeCardComponent,
		MatMiniFabAnchor,
		MatFabAnchor,
		NgTemplateOutlet,
		RouterLink,
		MatFabButton,
		MatMiniFabButton,
	],
	templateUrl: './tyre-changes-view.component.html',
	styleUrl: './tyre-changes-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [skeletonFadeOut, skeletonFadeIn],
	host: { class: 'selected-vehicle-page' },
})
export class TyreChangesViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
	protected selectedVehicleService = inject(SelectedVehicleService);

	protected readonly isChristmasTime = isTwinkleLightsActive;
	private tyreChangeApi = inject(TyreChangeRestApiService);
	private readonly tyreChangesResource = httpResource<TyreChange[]>(() =>
		this.tyreChangeApi.getTyreChangesUrl(this.vehicleId()),
	);
	readonly isLoading = this.tyreChangesResource.isLoading;
	readonly tyreChanges = computed(() => {
		if (!this.tyreChangesResource.isLoading() && this.tyreChangesResource.value()) {
			return this.tyreChangesResource.value()!;
		}
		return [];
	});

	constructor() {
		super('medium', 'large');
	}
}
