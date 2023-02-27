import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Consumption } from '../entities/consumption';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { ActivatedRoute } from '@angular/router';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { AddStopConsumptionBottomSheetComponent } from '../components/add-stop-consumption-bottom-sheet/add-stop-consumption-bottom-sheet.component';
import { StopRestApiService } from '../services/stop-rest-api.service';
import { Stop } from '../entities/stop';
import { DefaultSortService } from '../services/default-sort.service';
import { Subscription } from 'rxjs';
import { PetrolStationRestApiService } from '../services/petrol-station-rest-api.service';
import { SeverityRestApiService } from '../severity/services/severity-rest-api.service';
import { Severity } from '../entities/severity';
import { PetrolStation } from '../entities/petrol-station';
import { ScrollPositionService } from '../services/scroll-position.service';

@Component({
	selector: 'app-vehicle-consumption',
	templateUrl: './vehicle-consumption.component.html',
	styleUrls: ['./vehicle-consumption.component.scss'],
})
export class VehicleConsumptionComponent implements OnInit, OnDestroy {
	@ViewChild('fuelConsumptionList', { static: false }) fuelConsumptionList?: ElementRef;

	loadingConsumptions = true;
	loadingStops = true;
	consumptions: Consumption[] = [];
	danglingStops: Stop[] = [];
	skeletonFuels = new Array(20);
	sortDescending = true;
	severities?: Severity[];
	petrolStations?: PetrolStation[];
	private vehicleId?: number;
	private subscription?: Subscription;
	private previousScrollPosition?: number;
	constructor(
		private severityRestApi: SeverityRestApiService,
		private consumptionRestApi: ConsumptionRestApiService,
		private petrolStationRestApi: PetrolStationRestApiService,
		private stopRestApi: StopRestApiService,
		private route: ActivatedRoute,
		private bottomSheet: MatBottomSheet,
		private defaultSort: DefaultSortService,
		private scrollPosition: ScrollPositionService
	) {}

	ngOnInit(): void {
		this.vehicleId = this.route.snapshot.params['vehicleId'];
		this.previousScrollPosition = this.scrollPosition.consumptionScrollPosition.get(this.vehicleId!);
		this.scrollPosition.consumptionScrollPosition.clear();

		this.severityRestApi.getSeverities(this.vehicleId!).subscribe({
			next: (value) => {
				this.severities = value;
			},
			error: (err) => {
				//TODO
				console.warn(err);
			},
		});

		this.petrolStationRestApi.getAllPetrolStations().subscribe({
			next: (value) => {
				this.petrolStations = value;
			},
			error: (err) => {
				console.error(err);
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
				(this.fuelConsumptionList?.nativeElement as HTMLElement).scrollTop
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
			const wrapper = document.getElementById('fuel-consumptions');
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
			const wrapper = document.getElementById('fuel-consumptions');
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
