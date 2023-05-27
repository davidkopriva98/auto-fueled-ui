import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { VehicleRestApiService } from '../../services/vehicle-rest-api.service';
import { Vehicle } from '../../entities/vehicle';
import { ActivatedRoute } from '@angular/router';
import { fadeInOut, rotate, slideInOut } from '../../animations';
import { Consumption } from '../../entities/consumption';
import { Stop } from '../../entities/stop';
import { Severity } from '../../entities/severity';
import { PetrolStation } from '../../entities/petrol-station';
import { Subscription } from 'rxjs';
import { SeverityRestApiService } from '../../severity/services/severity-rest-api.service';
import { ConsumptionRestApiService } from '../../services/consumption-rest-api.service';
import { StopRestApiService } from '../../services/stop-rest-api.service';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { DefaultSortService } from '../../services/default-sort.service';
import { ScrollPositionService } from '../../services/scroll-position.service';
import { BreakpointObserver } from '@angular/cdk/layout';
import { AddStopConsumptionBottomSheetComponent } from '../components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { DrawerLinks } from '../../helpers/drawer-links';
import { DrawerLink } from '../../entities/drawer-link';
import { CommunicatorService } from '../services/communicator.service';
import { ManageDefaultSortBottomSheetComponent } from '../../components/manage-default-sort-bottom-sheet/manage-default-sort-bottom-sheet.component';

@Component({
	selector: 'app-all-consumption',
	templateUrl: './all-consumption.component.html',
	styleUrls: ['./all-consumption.component.scss'],
	animations: [rotate, slideInOut, fadeInOut],
})
export class AllConsumptionComponent implements OnInit, OnDestroy {
	@ViewChild('scrollList', { static: false }) scrollList?: ElementRef;

	title = 'Poraba goriva';
	vehicle?: Vehicle;
	loadingConsumptions = true;
	isSmallScreen = true;
	loadingStops = true;
	consumptions: Consumption[] = [];
	danglingStops: Stop[] = [];
	skeletonFuels = new Array(20);
	sortDescending = true;
	severities: Severity[] = [];
	petrolStations: PetrolStation[] = [];
	links: DrawerLink[] = [];
	protected readonly DrawerLinks = DrawerLinks;
	private vehicleId?: number;
	private subscription?: Subscription;
	private previousScrollPosition?: number;

	constructor(
		private vehicleApi: VehicleRestApiService,
		private severityRestApi: SeverityRestApiService,
		private consumptionRestApi: ConsumptionRestApiService,
		private stopRestApi: StopRestApiService,
		private route: ActivatedRoute,
		private bottomSheet: MatBottomSheet,
		private defaultSort: DefaultSortService,
		private scrollPosition: ScrollPositionService,
		private breakpointObserver: BreakpointObserver,
		private communicator: CommunicatorService
	) {}

	ngOnInit(): void {
		this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;

		this.vehicleApi.getVehicle(this.vehicleId).subscribe({
			next: (response) => {
				this.vehicle = response;
				this.title = `${this.vehicle.make} ${this.vehicle.model}`;
			},
		});

		this.links = DrawerLinks.forAllConsumption(this.vehicleId);

		this.isSmallScreen = this.breakpointObserver.isMatched('(max-width: 959px)');

		this.petrolStations = this.route.snapshot.data['petrolStations'];

		this.previousScrollPosition = this.scrollPosition.consumptionScrollPosition.get(this.vehicleId!);
		this.scrollPosition.consumptionScrollPosition.clear();

		this.severityRestApi.getSeverities(this.vehicleId!).subscribe({
			next: (value) => {
				this.severities = value;
				this.communicator.severities = value;
			},
			error: (err) => {
				//TODO
				console.warn(err);
			},
		});

		this.stopRestApi.getDanglingStop(this.vehicleId!).subscribe({
			next: (response) => {
				this.danglingStops = response;
				this.loadingStops = false;
			},
			error: (err) => {
				//TODO
				this.loadingStops = false;
				console.warn(err);
			},
		});

		this.subscription = this.defaultSort.defaultSort.subscribe((sort) => {
			this.sortDescending = sort === 'DESCENDING';
			this.fetchConsumptions(sort, true);
		});
	}

	ngOnDestroy(): void {
		if (this.consumptions && this.consumptions.length > 0) {
			this.scrollPosition.consumptionScrollPosition.set(
				this.vehicleId!,
				(this.scrollList?.nativeElement as HTMLElement).scrollTop
			);
		}
		if (this.subscription) {
			this.subscription.unsubscribe();
			this.subscription = undefined;
		}
	}

	getConsumptionByIndex(index: number): number | undefined {
		return this.consumptions[index + 1]?.consumption;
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

	private fetchConsumptions(sort: string, scrollToElement = false): void {
		this.consumptionRestApi.getAllConsumptionsByVehicleId(this.vehicleId!, sort).subscribe({
			next: (response) => {
				setTimeout(() => {
					this.loadingConsumptions = false;
					if (sort === 'ASCENDING') {
						this.scrollBottom(scrollToElement);
					} else {
						this.scrollTop(scrollToElement);
					}
				}, 250);
				this.consumptions = response;
			},
			error: (err) => {
				//TODO
				console.warn(err);
				this.loadingConsumptions = false;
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
