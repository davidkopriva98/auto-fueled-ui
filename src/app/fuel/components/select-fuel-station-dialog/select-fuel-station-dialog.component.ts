import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';

import { NearestFuelPrices } from '../../../entities/nearest-fuel-prices';

@Component({
	selector: 'app-select-fuel-station-dialog',
	templateUrl: './select-fuel-station-dialog.component.html',
	styleUrls: ['./select-fuel-station-dialog.component.scss'],
	imports: [MatDialogModule, MatRadioModule, ReactiveFormsModule, FormsModule, MatButtonModule],
})
export class SelectFuelStationDialogComponent {
	data = inject<{
    nearestStations: NearestFuelPrices[];
}>(MAT_DIALOG_DATA);

	selectedStation?: NearestFuelPrices;
}
