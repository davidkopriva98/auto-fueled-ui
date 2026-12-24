import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import {
	afterRenderEffect,
	ChangeDetectionStrategy,
	Component,
	effect,
	ElementRef,
	inject,
	input,
	numberAttribute,
	signal,
	viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { debounceTime, fromEvent, skip } from 'rxjs';

import { BaseComponent } from '../../../helpers/base-component';
import { SelectedVehicleService } from '../../../selected-vehicle/services/selected-vehicle.service';
import { skeletonFadeIn, skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfSkeletonSpecialGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-special-grid-cards/af-skeleton-special-grid-cards.component';
import { isTwinkleLightsActive } from '../../../shared/holiday/holiday-season';
import { BottomCostSearchFilterTypeComponent } from '../../components/bottom-cost-search-filter-type/bottom-cost-search-filter-type.component';
import { CostCardComponent } from '../../components/cost-card/cost-card.component';
import { AllCostsResponse } from '../../entities/all-costs-response';
import { Cost } from '../../entities/cost';
import { AllCostsFiltersService } from '../../services/all-costs-filters.service';
import { CostRestApiService } from '../../services/cost-rest-api.service';

@Component({
	selector: 'app-costs-view',
	imports: [
		NgOptimizedImage,
		MatFabButton,
		MatIcon,
		CostCardComponent,
		FormsModule,
		AfNoDataComponent,
		AfSkeletonSpecialGridCardsComponent,
		AfGridComponent,
		MatMiniFabButton,
		NgTemplateOutlet,
	],
	animations: [skeletonFadeOut, skeletonFadeIn],
	templateUrl: './costs-view.component.html',
	styleUrl: './costs-view.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'selected-vehicle-page' },
})
export class CostsViewComponent extends BaseComponent {
	readonly vehicleId = input.required({ transform: (v: string) => numberAttribute(v) });
	protected selectedVehicleService = inject(SelectedVehicleService);

	readonly costs = signal<Cost[]>([]);

	protected costGrid = viewChild(AfGridComponent, { read: ElementRef });

	protected allCostsCount = signal(0);
	protected currentCostsCount = signal(0);
	protected isLoading = signal(true);
	protected clearSearchFilter = signal(false);
	protected onlyServices = input<boolean>(false);

	protected readonly isChristmasTime = isTwinkleLightsActive;
	protected allCostsFilters = inject(AllCostsFiltersService);
	protected internalScrollPosition = 0;
	private costApi = inject(CostRestApiService);
	private router = inject(Router);
	private bottomSheet = inject(MatBottomSheet);
	private pageSize = 20;
	private page = 0;

	constructor() {
		super('medium', 'large');

		effect(() => {
			console.debug('Vehicle id loaded', this.vehicleId());
			this.fetchCosts();
		});

		afterRenderEffect(() => {
			if (this.costGrid()) {
				const rawElement = this.costGrid()!.nativeElement as HTMLElement;
				fromEvent(rawElement, 'scroll')
					.pipe(takeUntilDestroyed(this.destroy), debounceTime(150))
					.subscribe(() => {
						const scrollPosition = rawElement.scrollTop;
						const scrollWindow = rawElement.scrollHeight - rawElement.offsetHeight;
						this.internalScrollPosition = rawElement.scrollTop;

						//Load new page if possible when 65% is scrolled
						if (scrollPosition * 1.25 >= scrollWindow && (this.page + 1) * this.pageSize < this.allCostsCount()) {
							this.fetchNewPage();
						}
					});
			}
		});

		this.allCostsFilters.filterByType.pipe(takeUntilDestroyed(), skip(1)).subscribe(() => {
			this.clearSearchFilter.set(false);
			this.isLoading.set(true);
			this.page = 0;
			this.costs.set([]);
			this.fetchCosts();
		});
		this.allCostsFilters.search.pipe(takeUntilDestroyed(), skip(1)).subscribe(() => {
			if (!this.clearSearchFilter()) {
				this.isLoading.set(true);
				this.page = 0;
				this.costs.set([]);
				this.fetchCosts();
			}
		});
	}

	clearFilters() {
		this.page = 0;
		this.clearSearchFilter.set(true);
		this.allCostsFilters.search.next('');
		this.allCostsFilters.filterByType.next(undefined);
	}

	protected createNew(): void {
		void this.router.navigate(['vehicle', this.vehicleId(), 'add', this.onlyServices() ? 'service' : 'cost']);
	}

	protected openFilterSheet(): void {
		this.bottomSheet.open(BottomCostSearchFilterTypeComponent, {
			data: 'filter',
			restoreFocus: false,
			disableClose: false,
			panelClass: 'curved-sheet',
		});
	}

	protected openSearchSheet(): void {
		this.bottomSheet.open(BottomCostSearchFilterTypeComponent, {
			data: 'search',
			restoreFocus: false,
			disableClose: false,
			panelClass: 'curved-sheet',
		});
	}

	protected scrollTop(scrollTo: number | undefined): void {
		setTimeout(() => {
			const wrapper = document.getElementById('scroll-list');
			if (wrapper != null) {
				wrapper.scroll({
					top: scrollTo ?? 0,
					left: 0,
					behavior: 'smooth',
				});
			}
		});
	}

	private fetchNewPage(): void {
		this.page++;
		this.fetchCosts();
	}

	private fetchCosts(): void {
		const filterBy = this.onlyServices() ? 7 : this.allCostsFilters.filterByType.getValue();
		this.costApi
			.getAllCosts(this.vehicleId(), this.allCostsFilters.search.getValue(), this.page, this.pageSize, filterBy)
			.subscribe({
				next: (value) => {
					if (value.status === 204) {
						this.costs.set([]);
					} else {
						const response: AllCostsResponse = value.body!;
						this.costs.set([...this.costs(), ...(response.costs ?? [])]);
						this.allCostsCount.set(response.allCount);
						this.currentCostsCount.set(response.currentCount);
					}
					this.isLoading.set(false);
				},
			});
	}
}
