import { Component, OnInit } from '@angular/core';
import { ManageVehicleFuelComponent } from '../manage-vehicle-fuel.component';

@Component({
	selector: 'app-add-fuel',
	templateUrl: '../manage-vehicle-fuel.component.html',
	styleUrls: ['../manage-vehicle-fuel.component.scss'],
})
export class AddFuelComponent extends ManageVehicleFuelComponent implements OnInit {
	ngOnInit(): void {
		this.title = 'Vnesi novo točenje';
	}
}
