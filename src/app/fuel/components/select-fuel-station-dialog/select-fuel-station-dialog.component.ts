import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { NearestFuelPrices } from '../../../entities/nearest-fuel-prices';
import { MatButtonModule } from '@angular/material/button';
import { NgFor } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';

@Component({
    selector: 'app-select-fuel-station-dialog',
    templateUrl: './select-fuel-station-dialog.component.html',
    styleUrls: ['./select-fuel-station-dialog.component.scss'],
    standalone: true,
    imports: [
        MatDialogModule,
        MatRadioModule,
        ReactiveFormsModule,
        FormsModule,
        NgFor,
        MatButtonModule,
    ],
})
export class SelectFuelStationDialogComponent {
	selectedStation?: NearestFuelPrices;
	constructor(@Inject(MAT_DIALOG_DATA) public data: { nearestStations: NearestFuelPrices[] }) {}
}
