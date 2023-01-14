import { Component, OnInit } from '@angular/core';
import { ManageVehicleComponent } from '../manage-vehicle.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
	selector: 'app-add-vehicle',
	templateUrl: '../manage-vehicle.component.html',
	styleUrls: ['../manage-vehicle.component.scss'],
})
export class AddVehicleComponent extends ManageVehicleComponent implements OnInit {
	constructor(private snackBar: MatSnackBar) {
		super();
	}

	override ngOnInit() {
		this.title = 'Dodaj novo vozilo';
		super.ngOnInit();
	}

	override saveVehicle() {
		if (this.vehicleForm.valid) {
			//todo
		} else {
			this.snackBar.open('Nepopolni podatki.', 'OK', { duration: 2500 });
		}
	}
}
