import { Component, OnInit } from '@angular/core';
import { ManageVehicleStopComponent } from '../manage-vehicle-stop.component';

@Component({
	selector: 'app-add-stop',
	templateUrl: '../manage-vehicle-stop.component.html',
	styleUrls: ['../manage-vehicle-stop.component.scss'],
})
export class AddStopComponent extends ManageVehicleStopComponent implements OnInit {
	override ngOnInit(): void {
		this.title = 'Vnesi novo točenje';
		super.ngOnInit();
	}
}
