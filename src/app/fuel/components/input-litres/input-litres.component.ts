import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { roundTo } from 'round-to';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NearestFuelPrices } from '../../../entities/nearest-fuel-prices';
import { SelectFuelStationDialogComponent } from '../select-fuel-station-dialog/select-fuel-station-dialog.component';
import { FuelPrice } from '../../../entities/fuel-price';
import { SelectFuelPriceBottomSheetComponent } from '../select-fuel-price-bottom-sheet/select-fuel-price-bottom-sheet.component';
import { HttpErrorResponse } from '@angular/common/http';
import { NearestFuelPricesRestApiService } from '../../../services/nearest-fuel-prices-rest-api.service';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VehicleRestApiService } from '../../../vehicle/services/vehicle-rest-api.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { rxResource } from '@angular/core/rxjs-interop';
import { AfDialogService } from '../../../shared/services/af-dialog.service';
import { DeviceSizeService } from '../../../services/device-size.service';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { Gap } from '../../../shared/types/gap.type';

@Component({
	selector: 'app-input-litres',
	templateUrl: './input-litres.component.html',
	styleUrls: ['./input-litres.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatIconModule, MatButtonModule, AfGridComponent],
})
export class InputLitresComponent {
	readonly showConsumption = input(false, { transform: booleanAttribute });
	readonly litresFormControl = input.required<FormControl<number | null>>();
	readonly pricePerLitreFormControl = input.required<FormControl<number | null>>();
	readonly totalCostFormControl = input.required<FormControl<number | null>>();
	readonly consumptionFormControl = input<FormControl<number | null>>();
	readonly tripFormControl = input<FormControl<number | null>>();
	readonly hideFindPetrolStationButton = input(true, { transform: booleanAttribute });
	readonly disablePetrolStationFind = input(true, { transform: booleanAttribute });
	readonly latitude = input<number>();
	readonly longitude = input<number>();
	readonly vehicleId = input.required<number>();

	readonly calculateConsumption = output();
	readonly selectedPetrolStation = output<string>();
	protected deviceSize = inject(DeviceSizeService);
	readonly gridColumns = computed(() => (this.deviceSize.isHandset() ? '1fr' : 'repeat(2, 1fr)'));
	readonly gridColumnGap = computed<Gap>(() => (this.deviceSize.isHandset() ? 'small' : 'large'));
	readonly gridRowGap = computed<Gap>(() => (this.deviceSize.isHandset() ? 'none' : 'small'));
	private snackBar = inject(MatSnackBar);
	private fuelPricesApi = inject(NearestFuelPricesRestApiService);
	private bottomSheet = inject(MatBottomSheet);
	private afDialog = inject(AfDialogService);
	private vehicleApi = inject(VehicleRestApiService);
	private readonly vehicleResponse = rxResource({
		request: () => this.vehicleId(),
		loader: (params) => this.vehicleApi.getVehicle(params.request),
	});
	private readonly fuelType = computed(() => {
		if (this.vehicleResponse.hasValue() && this.vehicleResponse.value()) {
			return this.vehicleResponse.value()!.fuelType;
		}
		return undefined;
	});

	calculatePrices(changed: 'ppl' | 'l' | 'p'): void {
		const litre = this.litresFormControl().value;
		const ppl = this.pricePerLitreFormControl().value;
		const totalPrice = this.totalCostFormControl().value;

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
		if (
			!this.hideFindPetrolStationButton() &&
			this.latitude() &&
			this.longitude() /*&& this.litresFormControl?.value*/
		) {
			this.fetchPricePerLitre();
		}
	}

	private fetchPricePerLitre(): void {
		if (this.latitude() && this.longitude() && !this.hideFindPetrolStationButton() && this.fuelType()) {
			this.fuelPricesApi.getNearestFuelPrice(this.latitude()!, this.longitude()!).subscribe({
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

	private calculatePrice(litre: number, ppl: number): void {
		this.totalCostFormControl().setValue(roundTo(litre * ppl, 2));
	}

	private calculateLitres(totalPrice: number, ppl: number): void {
		this.litresFormControl().setValue(roundTo(totalPrice / ppl, 2));
	}

	private calculatePricePerLitre(litre: number, totalPrice: number): void {
		this.pricePerLitreFormControl().setValue(roundTo(totalPrice / litre, 3));
	}

	private selectFuelPrice(fuelPrices: NearestFuelPrices[]): void {
		for (const fuelStation of fuelPrices) {
			if (fuelStation.name.toUpperCase().includes('MOL PAY&GO')) {
				fuelStation.name = fuelStation.name.replace('MOL PAY&GO', 'INA');
			}
		}

		if (fuelPrices == null) {
			this.snackBar.open('Nobene črpalke ni v bližini.', 'OK');
		} else if (fuelPrices.length === 1) {
			this.selectedPetrolStation.emit(fuelPrices[0].name);
			this.showCorrectFuelPrice(fuelPrices[0]);
		} else if (fuelPrices.length > 1) {
			const dialogRef = this.afDialog.openDialog(SelectFuelStationDialogComponent, {
				data: { nearestStations: fuelPrices },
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
		if (this.fuelType() === 'petrol') {
			fuelPriceList.push(...this.getPetrolFuelPrices(prices));
		} else if (this.fuelType() === 'diesel') {
			fuelPriceList.push(...this.getDieselFuelPrices(prices));
		} else {
			fuelPriceList.push(...this.getPetrolFuelPrices(prices));
			fuelPriceList.push(...this.getDieselFuelPrices(prices));
			fuelPriceList.push(...this.getLpgFuelPrices(prices));
		}
		this.bottomSheet
			.open(SelectFuelPriceBottomSheetComponent, {
				data: { prices: fuelPriceList },
				disableClose: true,
			})
			.afterDismissed()
			.subscribe((response) => {
				if (response != undefined) {
					this.pricePerLitreFormControl().setValue(response);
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
