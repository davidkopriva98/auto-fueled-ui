import { ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { BaseComponent } from '../../../helpers/base-component';
import { isChristmasTime } from 'src/app/helpers/christmas-time';
import { TyreRestApiService } from '../../services/tyre-rest-api.service';
import { httpResource } from '@angular/common/http';
import { TyreResponse } from '../../entities/tyre-response';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfSkeletonSpecialGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-special-grid-cards/af-skeleton-special-grid-cards.component';
import { MatFabAnchor, MatMiniFabAnchor } from '@angular/material/button';
import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TyreChangeCardComponent } from '../../components/tyre-change-card/tyre-change-card.component';
import { MatIcon } from '@angular/material/icon';
import { TyreCardComponent } from '../../components/tyre-card/tyre-card.component';
import { skeletonFadeIn, skeletonFadeOut } from '../../../shared/animations/skeleton.animations';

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
	],
	templateUrl: './tyres-view.component.html',
	styleUrl: './tyres-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [skeletonFadeOut, skeletonFadeIn],
	host: { class: 'selected-vehicle-page' },
})
export class TyresViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });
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

	reloadTyres(really: boolean): void {
		if (really) {
			this.tyresResource.reload();
		}
	}

	protected readonly isChristmasTime = isChristmasTime;

	constructor() {
		super('medium', 'large');
	}
}
