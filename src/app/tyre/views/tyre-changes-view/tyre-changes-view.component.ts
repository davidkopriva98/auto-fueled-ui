import { ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { skeletonFadeIn, skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { BaseComponent } from '../../../helpers/base-component';
import { httpResource } from '@angular/common/http';
import { TyreChangeRestApiService } from '../../services/tyre-change-rest-api.service';
import { TyreChange } from '../../entities/tyre-change';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { isChristmasTime } from 'src/app/helpers/christmas-time';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import {
	AfSkeletonSpecialGridCardsComponent
} from '../../../shared/components/skeletons/af-skeleton-special-grid-cards/af-skeleton-special-grid-cards.component';
import { MatFabAnchor, MatMiniFabAnchor } from '@angular/material/button';
import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { TyreChangeCardComponent } from '../../components/tyre-change-card/tyre-change-card.component';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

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
	],
	templateUrl: './tyre-changes-view.component.html',
	styleUrl: './tyre-changes-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [skeletonFadeOut, skeletonFadeIn],
	host: { class: 'selected-vehicle-page' },
})
export class TyreChangesViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: numberAttribute });

	protected readonly isChristmasTime = isChristmasTime;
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
