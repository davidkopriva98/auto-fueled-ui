import {
	ChangeDetectionStrategy,
	ChangeDetectorRef,
	Component,
	EventEmitter,
	Input,
	OnChanges,
	OnDestroy,
	OnInit,
	Output,
	SimpleChanges,
} from '@angular/core';
import { roundTo } from 'round-to';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { NearestFuelPrices } from '../../../entities/nearest-fuel-prices';
import { SelectFuelStationDialogComponent } from '../select-fuel-station-dialog/select-fuel-station-dialog.component';
import { FuelPrice } from '../../../entities/fuel-price';
import { SelectFuelPriceBottomSheetComponent } from '../select-fuel-price-bottom-sheet/select-fuel-price-bottom-sheet.component';
import { HttpErrorResponse } from '@angular/common/http';
import { NearestFuelPricesRestApiService } from '../../../services/nearest-fuel-prices-rest-api.service';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VehicleRestApiService } from '../../../services/vehicle-rest-api.service';
import { Vehicle } from '../../../entities/vehicle';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
    selector: 'app-input-litres',
    templateUrl: './input-litres.component.html',
    styleUrls: ['./input-litres.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatIconModule,
        NgIf,
        MatButtonModule,
    ],
})
export class InputLitresComponent implements OnInit, OnDestroy, OnChanges {
	@Input() showConsumption = true;
	@Input() litresFormControl?: FormControl<number | null>;
	@Input() pricePerLitreFormControl?: FormControl<number | null>;
	@Input() totalCostFormControl?: FormControl<number | null>;
	@Input() consumptionFormControl?: FormControl<number | null>;
	@Input() tripFormControl?: FormControl<number | null>;
	@Input() triggerErrors?: EventEmitter<unknown>;
	@Input() disableOnlinePrice = true;
	@Input() latitude?: number;
	@Input() longitude?: number;
	@Input() vehicleId?: number;
	@Output() calculateConsumption = new EventEmitter<undefined>();
	@Output() selectedPetrolStation = new EventEmitter<string>();

	private vehicle?: Vehicle;
	private eventSubscription?: Subscription;

	constructor(
		private cd: ChangeDetectorRef,
		private fuelPricesApi: NearestFuelPricesRestApiService,
		private bottomSheet: MatBottomSheet,
		private dialog: MatDialog,
		public snackBar: MatSnackBar,
		private vehicleApi: VehicleRestApiService
	) {}

	ngOnDestroy(): void {
		if (this.eventSubscription) {
			this.eventSubscription.unsubscribe();
			this.eventSubscription = undefined;
		}
	}

	ngOnInit(): void {
		if (this.triggerErrors !== undefined) {
			this.eventSubscription = this.triggerErrors.subscribe(() => {
				this.cd.detectChanges();
			});
		}
		this.getVehicle();
		this.disableOnlinePrice = this.latitude === undefined || this.longitude === undefined;
	}

	ngOnChanges(changes: SimpleChanges) {
		if (changes['latitude']) {
			this.disableOnlinePrice = this.latitude === undefined || this.longitude === undefined;
		} else if (changes['longitude']) {
			this.disableOnlinePrice = this.latitude === undefined || this.longitude === undefined;
		}
	}

	calculatePrices(changed: 'ppl' | 'l' | 'p'): void {
		const litre = this.litresFormControl?.value;
		const ppl = this.pricePerLitreFormControl?.value;
		const totalPrice = this.totalCostFormControl?.value;

		switch (changed) {
			case 'ppl':
				if (litre && ppl) {
					this.calculatePrice(ppl, litre);
				} else if (ppl && totalPrice) {
					this.calculateLitres(totalPrice, ppl);
				}
				break;
			case 'l':
				if (litre && ppl) {
					this.calculatePrice(ppl, litre);
				} else if (litre && totalPrice) {
					this.calculatePricePerLitre(litre, totalPrice);
				}
				break;
			case 'p':
				if (litre && totalPrice) {
					this.calculatePricePerLitre(litre, totalPrice);
				} else if (ppl && totalPrice) {
					this.calculateLitres(totalPrice, ppl);
				}
				break;
		}
	}

	tryFuelPriceFetch(): void {
		if (!this.disableOnlinePrice && this.latitude && this.longitude /*&& this.litresFormControl?.value*/) {
			this.fetchPricePerLitre();
		}
	}

	private fetchPricePerLitre(): void {
		if (this.latitude && this.longitude && !this.disableOnlinePrice && this.vehicle && this.vehicle.fuelType) {
			this.fuelPricesApi.getNearestFuelPrice(this.latitude, this.longitude).subscribe({
				next: (response) => {
					if (response != null) {
						this.selectFuelPrice(response);
					} else {
						console.error('No fuel station nearby found.');
						this.snackBar.open(`V bližini ni bila najdena nobena črpalka.`, 'OK');
					}
				},
				error: (err: HttpErrorResponse) => {
					console.error('Error while getting fuel prices', err);
					this.snackBar.open(`Napaka med pridobivanjem cene ${err.status}`, 'OK');
				},
			});
		} else {
			this.snackBar.open('Avtomatsko pridobivanje cene ni možno.', 'OK');
		}
	}

	private getVehicle(): void {
		this.vehicleApi.getVehicle(this.vehicleId!).subscribe({
			next: (vehicleResponse) => {
				this.vehicle = vehicleResponse;
			},
			error: (err) => {
				console.error(`Error while getting vehicle ${this.vehicleId}.`, err);
			},
		});
	}

	private calculatePrice(litre: number, ppl: number): void {
		this.totalCostFormControl?.setValue(roundTo(litre * ppl, 2));
	}

	private calculateLitres(totalPrice: number, ppl: number): void {
		this.litresFormControl?.setValue(roundTo(totalPrice / ppl, 2));
	}

	private calculatePricePerLitre(litre: number, totalPrice: number): void {
		this.pricePerLitreFormControl?.setValue(roundTo(totalPrice / litre, 3));
	}

	private selectFuelPrice(fuelPrices: NearestFuelPrices[]): void {
		for (const fuelStation of fuelPrices) {
			if (fuelStation.name.toLowerCase().includes('fe trading')) {
				fuelStation.name = 'FE Trading - AVANTI';
			}
		}

		if (fuelPrices == null) {
			this.snackBar.open('Nobene črpalke ni v bližini.', 'OK');
		} else if (fuelPrices.length === 1) {
			this.selectedPetrolStation.emit(fuelPrices[0].name);
			this.showCorrectFuelPrice(fuelPrices[0]);
		} else if (fuelPrices.length > 1) {
			const dialogRef = this.dialog.open(SelectFuelStationDialogComponent, {
				data: { nearestStations: fuelPrices },
				maxWidth: '95vw',
				disableClose: true,
			});

			dialogRef.afterClosed().subscribe((result: NearestFuelPrices) => {
				if (result != undefined) {
					this.selectedPetrolStation.emit(result.name);
					this.showCorrectFuelPrice(result);
				}
			});
		}
	}

	private showCorrectFuelPrice(prices: NearestFuelPrices): void {
		const fuelPriceList: FuelPrice[] = [];
		if (this.vehicle!.fuelType === 'petrol') {
			fuelPriceList.push(...this.getPetrolFuelPrices(prices));
		} else if (this.vehicle!.fuelType === 'diesel') {
			fuelPriceList.push(...this.getDieselFuelPrices(prices));
		} else {
			fuelPriceList.push(...this.getPetrolFuelPrices(prices));
			fuelPriceList.push(...this.getDieselFuelPrices(prices));
			fuelPriceList.push(...this.getLpgFuelPrices(prices));
		}
		this.bottomSheet
			.open(SelectFuelPriceBottomSheetComponent, { data: { prices: fuelPriceList }, disableClose: true })
			.afterDismissed()
			.subscribe((response) => {
				if (response != undefined) {
					this.pricePerLitreFormControl?.setValue(response);
					this.calculatePrices('ppl');
					this.calculateConsumption.emit();
				}
			});
	}

	private getPetrolFuelPrices(prices: NearestFuelPrices): FuelPrice[] {
		const fuelPrices: FuelPrice[] = [];
		if (prices.petrol95) {
			fuelPrices.push({ price: prices.petrol95, name: 'Bencin 95' });
		}
		if (prices.petrol98) {
			fuelPrices.push({ price: prices.petrol98, name: 'Bencin 98' });
		}
		if (prices.petrol100) {
			fuelPrices.push({ price: prices.petrol100, name: 'Bencin 100' });
		}
		return fuelPrices;
	}

	private getDieselFuelPrices(prices: NearestFuelPrices): FuelPrice[] {
		const fuelPrices: FuelPrice[] = [];
		if (prices.dizel) {
			fuelPrices.push({ price: prices.dizel, name: 'Dizel' });
		}
		if (prices.dizelPremium) {
			fuelPrices.push({ price: prices.dizelPremium, name: 'Dizel Premium' });
		}
		return fuelPrices;
	}

	private getLpgFuelPrices(prices: NearestFuelPrices): FuelPrice[] {
		const fuelPrices: FuelPrice[] = [];
		if (prices.lpg) {
			fuelPrices.push({ price: prices.lpg, name: 'LPG' });
		}
		return fuelPrices;
	}
}
