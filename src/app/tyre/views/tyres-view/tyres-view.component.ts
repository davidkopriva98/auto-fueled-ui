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
import { TyreCardComponent } from '../../components/tyre-card/tyre-card.component';
import { TyreResponse } from '../../entities/tyre-response';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';

@Component({
	selector: 'app-tyres-view',
	imports: [
		AfGridComponent,
		AfNoDataComponent,
		AfSkeletonSpecialGridCardsComponent,
		MatFabAnchor,
		MatIcon,
		MatMiniFabAnchor,
		NgOptimizedImage,
		RouterLink,
		TyreCardComponent,
		NgTemplateOutlet,
		MatMiniFabButton,
		MatFabButton,
	],
	templateUrl: './tyres-view.component.html',
	styleUrl: './tyres-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [skeletonFadeOut, skeletonFadeIn],
	host: { class: 'selected-vehicle-page' },
})
export class TyresViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
	protected readonly isChristmasTime = isTwinkleLightsActive;
	protected selectedVehicleService = inject(SelectedVehicleService);
	private tyreApi = inject(TyreRestApiService);
	private readonly tyresResource = httpResource<TyreResponse>(() => this.tyreApi.getTyresUrl(this.vehicleId()));
	readonly isLoading = this.tyresResource.isLoading;
	readonly activeTyres = computed(() => {
		if (!this.tyresResource.isLoading() && this.tyresResource.value()) {
			return this.tyresResource.value()!.active;
		}
		return [];
	});
	readonly retiredTyres = computed(() => {
		if (!this.tyresResource.isLoading() && this.tyresResource.value()) {
			return this.tyresResource.value()!.retired;
		}
		return [];
	});

	constructor() {
		super('medium', 'large');
	}

	reloadTyres(really: boolean): void {
		if (really) {
			this.tyresResource.reload();
		}
	}
}
