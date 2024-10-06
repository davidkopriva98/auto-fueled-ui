import {
	ChangeDetectionStrategy,
	Component,
	effect,
	ElementRef,
	inject,
	input,
	numberAttribute,
	signal,
	viewChild,
	WritableSignal,
} from '@angular/core';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { MatDivider } from '@angular/material/divider';
import { MatSidenav, MatSidenavContainer, MatSidenavContent } from '@angular/material/sidenav';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { NgForOf, NgIf, NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { SkeletonVehicleCardComponent } from '../../components/skeleton-vehicle-card/skeleton-vehicle-card.component';
import { VehicleCardComponent } from '../../vehicle/components/vehicle-card/vehicle-card.component';
import { CostRestApiService } from '../services/cost-rest-api.service';
import { Cost } from '../entities/cost';
import { isChristmasTime } from '../../helpers/christmas-time';
import { ConsumptionCardComponent } from '../../fuel/components/consumption-card/consumption-card.component';
import { MatButton, MatFabButton, MatIconButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ITEMS_ANIMATION, LIST_ANIMATION, PREVENT_ANIMATION } from '../../animations/list-items.animation';
import { Router } from '@angular/router';
import { CostCardComponent } from '../components/cost-card/cost-card.component';
import { debounceTime, fromEvent, skip } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AllCostsResponse } from '../entities/all-costs-response';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { slideInVertical, slideOutVertical } from '../../animations/animations';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { BottomCostSearchFilterTypeComponent } from '../components/bottom-cost-search-filter-type/bottom-cost-search-filter-type.component';
import { AllCostsFiltersService } from '../services/all-costs-filters.service';
import { MatBadge } from '@angular/material/badge';
import { BaseComponent } from '../../helpers/base-component';
import { PageMode } from '../../helpers/page-mode.enum';

@Component({
	selector: 'app-all-costs',
	standalone: true,
	imports: [
		AllAppsComponent,
		BottomAllAppsButtonComponent,
		FooterComponent,
		MatDivider,
		MtxLoader,
		NavBarComponent,
		NgForOf,
		NgIf,
		NgOptimizedImage,
		SkeletonVehicleCardComponent,
		VehicleCardComponent,
		ConsumptionCardComponent,
		MatButton,
		MatFabButton,
		MatIcon,
		MatIconButton,
		CostCardComponent,
		MatMiniFabButton,
		MatFormField,
		MatLabel,
		MatSelect,
		FormsModule,
		MatOption,
		TitleCasePipe,
		MatBadge,
		MatSidenavContainer,
		MatSidenav,
		MatSidenavContent,
	],
	animations: [LIST_ANIMATION(100), ITEMS_ANIMATION, slideInVertical, slideOutVertical, PREVENT_ANIMATION],
	templateUrl: './all-costs.component.html',
	styleUrl: './all-costs.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllCostsComponent extends BaseComponent {
	protected costs: WritableSignal<Cost[]> = signal([]);
	protected allCostsCount: WritableSignal<number> = signal(0);
	protected currentCostsCount: WritableSignal<number> = signal(0);
	protected loading: WritableSignal<boolean> = signal(true);
	protected clearSearchFilter: WritableSignal<boolean> = signal(false);
	protected vehicleId = input.required({ transform: (v) => numberAttribute(v, -1) });
	protected onlyServices = input<boolean>(false);

	protected skeletonCosts = new Array(20);
	protected readonly isChristmasTime = isChristmasTime;
	protected allCostsFilters = inject(AllCostsFiltersService);
	protected internalScrollPosition: number = 0;
	private costApi = inject(CostRestApiService);
	private router = inject(Router);
	private bottomSheet = inject(MatBottomSheet);
	private scrollList = viewChild<ElementRef<HTMLElement>>('scrollList');
	private pageSize = 15;
	private page = 0;

	constructor() {
		super();

		effect(() => {
			console.debug('Vehicle id loaded', this.vehicleId());
			this.fetchCosts();
		});

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: false,
					mode: 'vehicle-details',
					vehicleId: this.vehicleId(),
					pageMode: PageMode.ALL_COST,
				});
			},
			{ allowSignalWrites: true },
		);

		effect(() => {
			if (this.scrollList() != undefined) {
				this.listenForScroll();
			}
		});

		this.allCostsFilters.filterByType.pipe(takeUntilDestroyed(), skip(1)).subscribe(() => {
			this.clearSearchFilter.set(false);
			this.loading.set(true);
			this.page = 0;
			this.costs.set([]);
			this.fetchCosts();
		});
		this.allCostsFilters.search.pipe(takeUntilDestroyed(), skip(1)).subscribe(() => {
			if (!this.clearSearchFilter()) {
				this.loading.set(true);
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
		void this.router.navigate(['vehicle', this.vehicleId(), this.onlyServices() ? 'service' : 'cost', 'add']);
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
			.getAllCosts(+this.vehicleId(), this.allCostsFilters.search.getValue(), this.page, this.pageSize, filterBy)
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
					this.loading.set(false);
				},
			});
	}

	private listenForScroll() {
		fromEvent(this.scrollList()!.nativeElement, 'scroll')
			.pipe(takeUntilDestroyed(this.destroy), debounceTime(150))
			.subscribe(() => {
				const scrollPosition = this.scrollList()!.nativeElement.scrollTop;
				const scrollWindow =
					this.scrollList()!.nativeElement.scrollHeight - this.scrollList()!.nativeElement.offsetHeight;
				this.internalScrollPosition = this.scrollList()!.nativeElement.scrollTop;

				//Load new page if possible when 65% is scrolled
				if (scrollPosition * 1.25 >= scrollWindow && (this.page + 1) * this.pageSize < this.allCostsCount()) {
					this.fetchNewPage();
				}
			});
	}
}
