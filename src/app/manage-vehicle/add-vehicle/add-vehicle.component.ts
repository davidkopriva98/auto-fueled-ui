import {Component, OnInit} from '@angular/core';
import {ManageVehicleComponent} from "../manage-vehicle.component";

@Component({
  selector: 'app-add-vehicle',
  templateUrl: '../manage-vehicle.component.html',
  styleUrls: ['../manage-vehicle.component.scss']
})
export class AddVehicleComponent extends ManageVehicleComponent implements OnInit {

  override ngOnInit() {
    this.title = 'Dodaj novo vozilo'
    super.ngOnInit();
  }

  override saveVehicle() {
    if (this.vehicleForm.valid) {
      //todo
    } else {
      //todo show snackbar
    }
  }

}
