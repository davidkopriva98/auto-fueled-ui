import {
	ChangeDetectionStrategy,
	ChangeDetectorRef,
	Component,
	computed,
	DestroyRef,
	effect,
	ElementRef,
	inject,
	Input,
	OnDestroy,
	OnInit,
	Signal,
	signal,
	viewChild,
	WritableSignal,
} from '@angular/core';
import { Vehicle } from '../../entities/vehicle';
import { RouterLink } from '@angular/router';
import { fadeInOut, rotate, slideInOut } from '../../animations/animations';
import { Consumption } from '../../entities/consumption';
import { Stop } from '../../entities/stop';
import { Severity } from '../../entities/severity';
import { PetrolStation } from '../../entities/petrol-station';
import { debounceTime, fromEvent, Subscription } from 'rxjs';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { DefaultSortService } from '../../services/default-sort.service';
import { ScrollPositionService } from '../../services/scroll-position.service';
import { AddStopConsumptionBottomSheetComponent } from '../components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { CommunicatorService } from '../services/communicator.service';
import { ManageDefaultSortBottomSheetComponent } from '../../components/manage-default-sort-bottom-sheet/manage-default-sort-bottom-sheet.component';
import { SkeletonVehicleCardComponent } from '../../components/skeleton-vehicle-card/skeleton-vehicle-card.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatButtonModule } from '@angular/material/button';
import { ConsumptionCardComponent } from '../components/consumption-card/consumption-card.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { NgOptimizedImage } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { ITEMS_ANIMATION, LIST_ANIMATION, PREVENT_ANIMATION } from '../../animations/list-items.animation';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { DeviceSizeService } from '../../services/device-size.service';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';
import { isChristmasTime } from '../../helpers/christmas-time';
import { RouteCacheService } from '../../services/route-cache.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
	selector: 'app-all-consumption',
	templateUrl: './all-consumption.component.html',
	styleUrls: ['./all-consumption.component.scss'],
	animations: [rotate, slideInOut, fadeInOut, LIST_ANIMATION(100), ITEMS_ANIMATION, PREVENT_ANIMATION],
	changeDetection: ChangeDetectionStrategy.OnPush,
	standalone: true,
	imports: [
		NavBarComponent,
		MatSidenavModule,
		MatMenuModule,
		RouterLink,
		MatIconModule,
		MatDividerModule,
		ConsumptionCardComponent,
		MatButtonModule,
		MtxLoaderModule,
		SkeletonVehicleCardComponent,
		NgOptimizedImage,
		MatBottomSheetModule,
		BottomAllAppsButtonComponent,
		AllAppsComponent,
	],
})
export class AllConsumptionComponent implements OnInit, OnDestroy {
	@Input({ required: true }) vehicleId!: number;
	@Input() petrolStations: PetrolStation[] = [];
	@Input() severities: Severity[] = [];
	@Input() vehicle!: Vehicle;
	loadingConsumptions: WritableSignal<boolean> = signal(true);
	loadingDanglingStops: WritableSignal<boolean> = signal(true);
	loading: Signal<boolean> = computed(() => this.loadingConsumptions() || this.loadingDanglingStops());
	consumptions: WritableSignal<Consumption[]> = signal([]);
	allConsumptionCount: WritableSignal<number> = signal(0);
	resetPage: WritableSignal<boolean> = signal(false);
	danglingStops: Stop[] = [];
	skeletonFuels = new Array(20);
	sortDescending = true;
	pageSize = 15;
	page!: number;
	protected deviceSize = inject(DeviceSizeService);
	protected readonly isChristmasTime = isChristmasTime;
	private scrollList = viewChild<ElementRef<HTMLElement>>('scrollList');
	private internalScrollPosition: number = 0;
	private consumptionRestApi = inject(ConsumptionRestApiService);
	private stopRestApi = inject(StopRestApiService);
	private bottomSheet = inject(MatBottomSheet);
	private defaultSort = inject(DefaultSortService);
	private scrollPosition = inject(ScrollPositionService);
	private communicator = inject(CommunicatorService);
	private subscription?: Subscription;
	private previousScrollPosition?: number;
	private firstLoad = true;
	private routeCache = inject(RouteCacheService);
	private cd = inject(ChangeDetectorRef);
	private destroy = inject(DestroyRef);

	constructor() {
		effect(() => {
			if (this.scrollList()) {
				fromEvent(this.scrollList()!.nativeElement, 'scroll')
					.pipe(takeUntilDestroyed(this.destroy), debounceTime(150))
					.subscribe(() => {
						const scrollPosition = this.scrollList()!.nativeElement.scrollTop;
						const scrollWindow =
							this.scrollList()!.nativeElement.scrollHeight - this.scrollList()!.nativeElement.offsetHeight;
						this.internalScrollPosition = this.scrollList()!.nativeElement.scrollTop;

						//Load new page if possible when 65% is scrolled
						if (scrollPosition * 1.35 >= scrollWindow && (this.page + 1) * this.pageSize < this.allConsumptionCount()) {
							this.fetchNewPage();
						}
					});
			}
		});
	}

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;
		this.communicator.severities = this.severities;

		this.page = this.scrollPosition.consumptionPagePosition.get(this.vehicleId) ?? 0;
		this.previousScrollPosition = this.scrollPosition.consumptionScrollPosition.get(this.vehicleId);
		this.scrollPosition.consumptionScrollPosition.clear();
		this.scrollPosition.consumptionPagePosition.clear();

		this.routeCache.attached.subscribe((values) => {
			if (values === 'Poraba goriva - Autofueled') {
				this.resetPage.set(true);
				setTimeout(() => {
					this.resetPage.set(false);
					this.scrollTop(this.internalScrollPosition);
				});
			}
		});

		this.stopRestApi.getDanglingStop(this.vehicleId).subscribe({
			next: (response) => {
				this.danglingStops = response;
				this.loadingDanglingStops.set(false);
			},
			error: (err) => {
				this.loadingDanglingStops.set(false);
				console.warn(err);
			},
		});

		this.subscription = this.defaultSort.defaultSort.subscribe((sort) => {
			this.loadingConsumptions.set(true);
			this.consumptions.set([]);
			this.sortDescending = sort === 'DESCENDING';

			if (this.firstLoad) {
				this.fetchConsumptions(sort, true, 0, (this.page + 1) * this.pageSize);
			} else {
				this.fetchConsumptions(sort);
			}
		});
	}

	ngOnDestroy(): void {
		if (this.consumptions() && this.consumptions().length > 0) {
			this.scrollPosition.consumptionScrollPosition.set(
				this.vehicleId!,
				(this.scrollList()!.nativeElement as HTMLElement).scrollTop,
			);
			this.scrollPosition.consumptionPagePosition.set(this.vehicleId!, this.page);
		}
		if (this.subscription) {
			this.subscription.unsubscribe();
			this.subscription = undefined;
		}
	}

	getConsumptionByIndex(index: number): number | undefined {
		return this.consumptions()[index + 1]?.consumption;
	}

	openSortBottomSheet(): void {
		this.bottomSheet.open(ManageDefaultSortBottomSheetComponent);
	}

	openBottomSheet(): void {
		const allLitres = this.danglingStops.map((stop) => stop.litres);
		let sumLitres = 0;
		if (allLitres.length > 0) {
			sumLitres = allLitres.reduce((sum, currentValue) => sum + currentValue);
		}

		this.bottomSheet.open(AddStopConsumptionBottomSheetComponent, {
			data: { id: this.vehicleId, danglingStopsLitres: sumLitres },
			restoreFocus: false,
		});
	}

	private fetchNewPage(): void {
		this.page++;
		this.fetchConsumptions(this.sortDescending ? 'DESCENDING' : 'ASCENDING');
	}

	private fetchConsumptions(
		sort: string,
		scrollToElement = false,
		page: number | undefined = undefined,
		pageSize: number | undefined = undefined,
	): void {
		page = page ?? this.page;
		pageSize = pageSize ?? this.pageSize;
		this.consumptionRestApi.getAllConsumptionsByVehicleId(this.vehicleId!, sort, page, pageSize).subscribe({
			next: (response) => {
				this.allConsumptionCount.set(response.allCount);
				this.consumptions.update((value) => {
					value.push(...response.consumptionBasicDtos);
					return value;
				});

				this.cd.detectChanges();
				setTimeout(() => {
					this.loadingConsumptions.set(false);
					if (sort === 'ASCENDING' && scrollToElement) {
						this.scrollBottom(this.previousScrollPosition);
					} else if (sort === 'DESCENDING' && scrollToElement) {
						this.scrollTop(this.previousScrollPosition);
					}
				}, 250);
			},
			error: (err) => {
				//TODO
				console.warn(err);
				this.loadingConsumptions.set(false);
			},
		});
	}

	private scrollTop(scrollTo: number | undefined): void {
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
