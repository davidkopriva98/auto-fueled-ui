import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { HttpParams, httpResource, HttpResourceRequest } from '@angular/common/http';
import {
	afterRenderEffect,
	ChangeDetectionStrategy,
	Component,
	computed,
	effect,
	ElementRef,
	inject,
	input,
	numberAttribute,
	OnDestroy,
	Signal,
	signal,
	untracked,
	viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { debounceTime, fromEvent } from 'rxjs';

import { Consumption } from '../../../entities/consumption';
import { ConsumptionResponse } from '../../../entities/consumption-response';
import { PetrolStation } from '../../../entities/petrol-station';
import { Severity } from '../../../entities/severity';
import { Stop } from '../../../entities/stop';
import { Vehicle } from '../../../entities/vehicle';
import { BaseComponent } from '../../../helpers/base-component';
import { isChristmasTime } from '../../../helpers/christmas-time';
import { PetrolStationLogosHolderService } from '../../../petrol-stations/services/petrol-station-logos-holder.service';
import { LinkedRoutesOverlayComponent } from '../../../routes/overlays/linked-routes-overlay/linked-routes-overlay.component';
import { AllConsumptionService } from '../../../services/all-consumption.service';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { DefaultSortService } from '../../../services/default-sort.service';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { skeletonFadeIn, skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { AfSkeletonSpecialGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-special-grid-cards/af-skeleton-special-grid-cards.component';
import { AddStopConsumptionBottomSheetComponent } from '../../components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { ConsumptionCardComponent } from '../../components/consumption-card/consumption-card.component';
import { DanglingStopsOverlayComponent } from '../../overlays/dangling-stops-overlay/dangling-stops-overlay.component';
import { CommunicatorService } from '../../services/communicator.service';

@Component({
	selector: 'app-all-consumptions-view',
	templateUrl: './all-consumptions-view.component.html',
	styleUrls: ['./all-consumptions-view.component.scss'],
	animations: [skeletonFadeOut, skeletonFadeIn],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		MatSidenavModule,
		MatMenuModule,
		MatIconModule,
		MatDividerModule,
		MatButtonModule,
		MtxLoaderModule,
		NgOptimizedImage,
		MatBottomSheetModule,
		AfGridComponent,
		AfSkeletonSpecialGridCardsComponent,
		AfNoDataComponent,
		ConsumptionCardComponent,
		NgTemplateOutlet,
		CdkConnectedOverlay,
		CdkOverlayOrigin,
		DanglingStopsOverlayComponent,
		LinkedRoutesOverlayComponent,
	],
	host: { class: 'selected-vehicle-page' },
})
export class AllConsumptionsViewComponent extends BaseComponent implements OnDestroy {
	readonly vehicleId = input.required({ transform: numberAttribute });
	readonly petrolStations = input<PetrolStation[]>([]);
	readonly severities = input<Severity[]>([]);
	readonly vehicle = input.required<Vehicle>();
	readonly sortDescending = signal(true);
	readonly consumptions = signal<Consumption[]>([]);
	protected internalScrollPosition = 0;
	protected readonly isChristmasTime = isChristmasTime;
	protected consumptionGrid = viewChild(AfGridComponent, { read: ElementRef });
	protected petrolStationLogosHolder = inject(PetrolStationLogosHolderService);
	protected areLinkedRoutesOpen = false;
	protected areDanglingOpen = false;
	private readonly pageSize = signal(15);
	private readonly page = signal(0);
	private consumptionRestApi = inject(ConsumptionRestApiService);
	private stopRestApi = inject(StopRestApiService);
	private bottomSheet = inject(MatBottomSheet);
	private defaultSort = inject(DefaultSortService);
	private allConsumptionService = inject(AllConsumptionService);
	private communicator = inject(CommunicatorService);
	private previousScrollPosition?: number;
	private firstLoad = true;
	private skipFetch = false;

	private readonly danglingStopsResource = httpResource<Stop[]>(
		() => this.stopRestApi.danglingStopsUrl(this.vehicleId()),
		{ defaultValue: [] },
	);

	protected readonly danglingStops = computed(() => {
		if (this.danglingStopsResource.hasValue()) {
			return this.danglingStopsResource.value();
		}
		return [];
	});
	private readonly pageRendered = signal(false);
	/*private readonly requestParams = computed(() => {
		return {
			page: this.page(),
			pageSize: this.pageSize(),
			sort: this.defaultSort.defaultSort(),
			pageRendered: this.pageRendered(),
		};
	});*/
	private readonly consumptionResourceRequest = computed<HttpResourceRequest | undefined>(() => {
		let params = new HttpParams().append('sortDirection', this.defaultSort.defaultSort());
		if (this.page() !== undefined) {
			params = params.append('page', this.page());
			if (this.pageSize() !== undefined) {
				params = params.append('pageSize', this.pageSize());
			}
		}
		if (this.pageRendered() && !this.skipFetch) {
			return {
				url: this.consumptionRestApi.getAllConsumptionsByVehicleIdUrl(this.vehicleId()),
				params: params,
			};
		} else {
			this.skipFetch = false;
			return undefined;
		}
	});
	private readonly consumptionResource = httpResource<ConsumptionResponse>(this.consumptionResourceRequest);
	private readonly firstLoading = signal(true);
	readonly isLoading: Signal<boolean> = computed(
		() => (this.consumptionResource.isLoading() && this.firstLoading()) || this.danglingStopsResource.isLoading(),
	);
	private readonly consumptionCount = computed(() => this.consumptionResource.value()?.allCount ?? 0);

	constructor() {
		super('medium', 'large');

		effect(() => {
			this.petrolStations().forEach((petrolStation) => {
				this.petrolStationLogosHolder.addPetrolStationLogo(petrolStation.id!, petrolStation.image);
			});
			untracked(() => this.petrolStationLogosHolder.allPetrolStations).set(this.petrolStations());
		});

		effect(() => {
			this.communicator.severities = this.severities();
		});

		afterRenderEffect(() => {
			if (this.allConsumptionService.consumptions.has(this.vehicleId())) {
				console.debug('Consumption is preloaded');
				this.skipFetch = true;
				this.consumptions.set(this.allConsumptionService.consumptions.get(this.vehicleId())!);
				this.firstLoading.set(false);
			}
			console.debug(
				'Consumption page is preloaded',
				this.allConsumptionService.consumptionPagePosition.get(this.vehicleId()) ?? -1,
			);
			this.page.set(this.allConsumptionService.consumptionPagePosition.get(this.vehicleId()) ?? 0);
			this.previousScrollPosition = this.allConsumptionService.consumptionScrollPosition.get(this.vehicleId());
			this.allConsumptionService.resetForVehicle(this.vehicleId(), true);

			console.debug(this.consumptionGrid());
			if (this.consumptionGrid()) {
				const rawElement = this.consumptionGrid()!.nativeElement as HTMLElement;
				fromEvent(rawElement, 'scroll')
					.pipe(takeUntilDestroyed(this.destroy), debounceTime(150))
					.subscribe(() => {
						const scrollPosition = rawElement.scrollTop;
						const scrollWindow = rawElement.scrollHeight - rawElement.offsetHeight;
						this.internalScrollPosition = rawElement.scrollTop;

						//when we restore consumptions we can't set count
						const consmpCount =
							this.consumptionCount() < this.consumptions().length
								? (this.allConsumptionService.consumptionsCount.get(this.vehicleId()) ?? 0)
								: this.consumptionCount();

						//Load new page if possible when 65% is scrolled
						if (scrollPosition * 1.35 >= scrollWindow && (this.page() + 1) * this.pageSize() < consmpCount) {
							this.fetchNewPage();
						}
					});
			}
			this.pageRendered.set(true);
		});

		effect(() => {
			if (this.consumptionResource.hasValue() && this.consumptionResource.value()) {
				untracked(() => {
					this.firstLoading.set(false);
					this.consumptions.set([...this.consumptions(), ...this.consumptionResource.value()!.consumptionBasicDtos]);
					this.allConsumptionService.resetForVehicle(this.vehicleId());
				});
			}
		});

		effect(() => {
			console.debug(
				`Consumptions changed ${this.consumptions().length} and isRendered ${untracked(() => this.pageRendered())}`,
			);
			if (untracked(() => this.pageRendered())) {
				untracked(() => {
					if (this.defaultSort.defaultSort() === 'ASCENDING' && this.firstLoad) {
						setTimeout(() => this.scrollBottom(this.previousScrollPosition));
					} else if (this.defaultSort.defaultSort() === 'DESCENDING' && this.firstLoad) {
						setTimeout(() => this.scrollTop(this.previousScrollPosition));
					}
					this.firstLoad = false;
				});
			}
		});

		effect(() => {
			this.sortDescending.set(this.defaultSort.defaultSort() === 'DESCENDING');
		});
	}

	ngOnDestroy(): void {
		if (this.consumptions() && this.consumptions().length > 0) {
			this.allConsumptionService.consumptionScrollPosition.set(
				this.vehicleId(),
				(this.consumptionGrid()!.nativeElement as HTMLElement).scrollTop,
			);
			this.allConsumptionService.consumptionPagePosition.set(this.vehicleId(), this.page());
			this.allConsumptionService.consumptions.set(this.vehicleId(), this.consumptions());
			this.allConsumptionService.consumptionsCount.set(this.vehicleId(), this.consumptionCount());
		}
	}

	getConsumptionByIndex(index: number): number | undefined {
		return this.consumptions()[index + 1]?.consumption;
	}

	openBottomSheet(): void {
		this.bottomSheet.open(AddStopConsumptionBottomSheetComponent, {
			data: { id: this.vehicleId() },
			restoreFocus: false,
			autoFocus: 'dialog',
		});
	}

	protected scrollTop(scrollTo: number | undefined): void {
		if (this.consumptionGrid() && this.consumptionGrid()!.nativeElement) {
			(this.consumptionGrid()!.nativeElement as HTMLElement).scroll({
				top: scrollTo ?? 0,
				left: 0,
				behavior: 'smooth',
			});
		}
	}

	private fetchNewPage(): void {
		this.page.set(this.page() + 1);
	}

	private scrollBottom(scrollTo: number | undefined): void {
		setTimeout(() => {
			const wrapper = document.getElementById('scroll-list');
			if (wrapper != null) {
				wrapper.scroll({
					top: scrollTo ?? wrapper.scrollHeight,
					left: 0,
					behavior: 'smooth',
				});
			}
		});
	}
}
