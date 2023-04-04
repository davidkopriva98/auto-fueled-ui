import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NearestFuelPrices } from '../../../entities/nearest-fuel-prices';

@Component({
	selector: 'app-select-fuel-station-dialog',
	templateUrl: './select-fuel-station-dialog.component.html',
	styleUrls: ['./select-fuel-station-dialog.component.scss'],
})
export class SelectFuelStationDialogComponent {
	selectedStation?: NearestFuelPrices;
	constructor(@Inject(MAT_DIALOG_DATA) public data: { nearestStations: NearestFuelPrices[] }) {}
}
