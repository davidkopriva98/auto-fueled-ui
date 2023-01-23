import { Component, OnInit } from '@angular/core';
import { ManageVehicleConsumptionComponent } from '../manage-vehicle-consumption.component';

@Component({
	selector: 'app-add-consumption',
	templateUrl: '../manage-vehicle-consumption.component.html',
	styleUrls: ['../manage-vehicle-consumption.component.scss'],
})
export class AddConsumptionComponent extends ManageVehicleConsumptionComponent implements OnInit {
	override ngOnInit(): void {
		this.title = 'Vnesi novo točenje';
		super.ngOnInit();
	}
}
