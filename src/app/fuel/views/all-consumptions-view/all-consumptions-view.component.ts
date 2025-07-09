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
import { Vehicle } from '../../../entities/vehicle';
import { Severity } from '../../../entities/severity';
import { PetrolStation } from '../../../entities/petrol-station';
import { debounceTime, fromEvent, of } from 'rxjs';
import { ConsumptionRestApiService } from '../../../services/consumption-rest-api.service';
import { StopRestApiService } from '../../../services/stop-rest-api.service';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { DefaultSortService } from '../../../services/default-sort.service';
import { AllConsumptionService } from '../../../services/all-consumption.service';
import { AddStopConsumptionBottomSheetComponent } from '../../components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { CommunicatorService } from '../../services/communicator.service';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { isChristmasTime } from '../../../helpers/christmas-time';
import { rxResource, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BaseComponent } from '../../../helpers/base-component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { Consumption } from '../../../entities/consumption';
import { AfSkeletonSpecialGridCardsComponent } from '../../../shared/components/skeletons/af-skeleton-special-grid-cards/af-skeleton-special-grid-cards.component';
import { skeletonFadeIn, skeletonFadeOut } from '../../../shared/animations/skeleton.animations';
import { AfNoDataComponent } from '../../../shared/components/af-no-data/af-no-data.component';
import { ConsumptionCardComponent } from '../../components/consumption-card/consumption-card.component';
import { PetrolStationLogosHolderService } from '../../../petrol-stations/services/petrol-station-logos-holder.service';
import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { TripsOverlayComponent } from '../../../trips/overlays/trips-overlay/trips-overlay.component';
import { httpResource } from '@angular/common/http';
import { Stop } from '../../../entities/stop';
import { DanglingStopsOverlayComponent } from '../../overlays/dangling-stops-overlay/dangling-stops-overlay.component';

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
		TripsOverlayComponent,
		DanglingStopsOverlayComponent,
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
	protected internalScrollPosition: number = 0;
	protected readonly isChristmasTime = isChristmasTime;
	protected consumptionGrid = viewChild(AfGridComponent, { read: ElementRef });
	protected petrolStationLogosHolder = inject(PetrolStationLogosHolderService);
	protected areTripsOpen = false;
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
	private readonly requestParams = computed(() => {
		return {
			page: this.page(),
			pageSize: this.pageSize(),
			sort: this.defaultSort.defaultSort(),
			pageRendered: this.pageRendered(),
		};
	});
	private readonly consumptionResource = rxResource({
		request: () => this.requestParams(),
		loader: (params) => {
			if (this.pageRendered() && !this.skipFetch) {
				return this.consumptionRestApi.getAllConsumptionsByVehicleId(
					this.vehicleId(),
					params.request.sort,
					params.request.page,
					params.request.pageSize,
				);
			}
			this.skipFetch = false;
			return of(undefined);
		},
	});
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
				fromEvent(this.consumptionGrid()!.nativeElement, 'scroll')
					.pipe(takeUntilDestroyed(this.destroy), debounceTime(150))
					.subscribe(() => {
						const scrollPosition = this.consumptionGrid()!.nativeElement.scrollTop;
						const scrollWindow =
							this.consumptionGrid()!.nativeElement.scrollHeight - this.consumptionGrid()!.nativeElement.offsetHeight;
						this.internalScrollPosition = this.consumptionGrid()!.nativeElement.scrollTop;

						//when we restore consumptions we can't set count
						const consmpCount =
							this.consumptionCount() < this.consumptions().length
								? this.allConsumptionService.consumptionsCount.get(this.vehicleId()) ?? 0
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
					if (this.requestParams().sort === 'ASCENDING' && this.firstLoad) {
						setTimeout(() => this.scrollBottom(this.previousScrollPosition));
					} else if (this.requestParams().sort === 'DESCENDING' && this.firstLoad) {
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
