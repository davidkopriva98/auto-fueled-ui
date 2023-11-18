import {
	ChangeDetectionStrategy,
	Component,
	computed,
	ElementRef,
	Input,
	OnDestroy,
	OnInit,
	Signal,
	signal,
	ViewChild,
	WritableSignal,
} from '@angular/core';
import { Vehicle } from '../../entities/vehicle';
import { RouterLink } from '@angular/router';
import { fadeInOut, rotate, slideInOut } from '../../animations/animations';
import { Consumption } from '../../entities/consumption';
import { Stop } from '../../entities/stop';
import { Severity } from '../../entities/severity';
import { PetrolStation } from '../../entities/petrol-station';
import { Subscription } from 'rxjs';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { DefaultSortService } from '../../services/default-sort.service';
import { ScrollPositionService } from '../../services/scroll-position.service';
import { BreakpointObserver } from '@angular/cdk/layout';
import { AddStopConsumptionBottomSheetComponent } from '../components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { DrawerLinks } from '../../helpers/drawer-links';
import { DrawerLink } from '../../entities/drawer-link';
import { CommunicatorService } from '../services/communicator.service';
import { ManageDefaultSortBottomSheetComponent } from '../../components/manage-default-sort-bottom-sheet/manage-default-sort-bottom-sheet.component';
import { SkeletonVehicleCardComponent } from '../../components/skeleton-vehicle-card/skeleton-vehicle-card.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { MatButtonModule } from '@angular/material/button';
import { ConsumptionCardComponent } from '../components/consumption-card/consumption-card.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';

@Component({
	selector: 'app-all-consumption',
	templateUrl: './all-consumption.component.html',
	styleUrls: ['./all-consumption.component.scss'],
	animations: [rotate, slideInOut, fadeInOut, LIST_ANIMATION(100), ITEMS_ANIMATION],
	changeDetection: ChangeDetectionStrategy.OnPush,
	standalone: true,
	imports: [
		NavBarComponent,
		MatSidenavModule,
		NgIf,
		NgFor,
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
	],
})
export class AllConsumptionComponent implements OnInit, OnDestroy {
	@ViewChild('scrollList', { static: false }) scrollList?: ElementRef;
	@Input({ required: true }) vehicleId!: number;
	@Input() petrolStations: PetrolStation[] = [];
	@Input() severities: Severity[] = [];
	@Input() vehicle!: Vehicle;

	loadingConsumptions: WritableSignal<boolean> = signal(true);
	loadingDanglingStops: WritableSignal<boolean> = signal(true);
	loading: Signal<boolean> = computed(() => this.loadingConsumptions() || this.loadingDanglingStops());
	isSmallScreen: WritableSignal<boolean> = signal(true);
	consumptions: WritableSignal<Consumption[]> = signal([]);
	allConsumptionCount: WritableSignal<number> = signal(0);

	title = 'Poraba goriva';
	danglingStops: Stop[] = [];
	skeletonFuels = new Array(20);
	sortDescending = true;
	links: DrawerLink[] = [];
	pageSize = 15;
	page!: number;
	protected readonly DrawerLinks = DrawerLinks;
	private subscription?: Subscription;
	private previousScrollPosition?: number;
	private firstLoad = true;

	constructor(
		private consumptionRestApi: ConsumptionRestApiService,
		private stopRestApi: StopRestApiService,
		private bottomSheet: MatBottomSheet,
		private defaultSort: DefaultSortService,
		private scrollPosition: ScrollPositionService,
		private breakpointObserver: BreakpointObserver,
		private communicator: CommunicatorService
	) {
		this.breakpointObserver
			.observe('(max-width: 959px)')
			.pipe(takeUntilDestroyed())
			.subscribe((result) => this.isSmallScreen.set(result.matches));
	}

	ngOnInit(): void {
		this.vehicleId = +this.vehicleId;
		this.title = `${this.vehicle.make} ${this.vehicle.model}`;
		this.communicator.severities = this.severities;

		this.links = DrawerLinks.forAllConsumption(this.vehicleId);

		this.page = this.scrollPosition.consumptionPagePosition.get(this.vehicleId) ?? 0;
		this.previousScrollPosition = this.scrollPosition.consumptionScrollPosition.get(this.vehicleId);
		this.scrollPosition.consumptionScrollPosition.clear();
		this.scrollPosition.consumptionPagePosition.clear();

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
		if (this.consumptions && this.consumptions.length > 0) {
			this.scrollPosition.consumptionScrollPosition.set(
				this.vehicleId!,
				(this.scrollList?.nativeElement as HTMLElement).scrollTop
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
		});
	}

	fetchNewPage(): void {
		this.page++;
		this.fetchConsumptions(this.sortDescending ? 'DESCENDING' : 'ASCENDING');
	}

	private fetchConsumptions(
		sort: string,
		scrollToElement = false,
		page: number | undefined = undefined,
		pageSize: number | undefined = undefined
	): void {
		page = page ?? this.page;
		pageSize = pageSize ?? this.pageSize;
		this.consumptionRestApi.getAllConsumptionsByVehicleId(this.vehicleId!, sort, page, pageSize).subscribe({
			next: (response) => {
				this.allConsumptionCount.set(response.allCount);
				this.consumptions.mutate((value) => value.push(...response.consumptionBasicDtos));

				setTimeout(() => {
					this.loadingConsumptions.set(false);
					if (sort === 'ASCENDING' && scrollToElement) {
						this.scrollBottom(scrollToElement);
					} else if (sort === 'DESCENDING' && scrollToElement) {
						this.scrollTop(scrollToElement);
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

	private scrollTop(scrollToElement: boolean): void {
		setTimeout(() => {
			const wrapper = document.getElementById('scroll-list');
			if (wrapper != null) {
				wrapper.scroll({
					top: scrollToElement ? this.previousScrollPosition : 0,
					left: 0,
					behavior: 'smooth',
				});
			}
		});
	}

	private scrollBottom(scrollToElement: boolean): void {
		setTimeout(() => {
			const wrapper = document.getElementById('scroll-list');
			if (wrapper != null) {
				wrapper.scroll({
					top: scrollToElement ? this.previousScrollPosition : wrapper.scrollHeight,
					left: 0,
					behavior: 'smooth',
				});
			}
		});
	}
}
