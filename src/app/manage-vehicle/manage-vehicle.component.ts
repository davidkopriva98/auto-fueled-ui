import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {VehicleForm} from "../entities/vehicle-form";

@Component({
  selector: 'app-manage-vehicle',
  templateUrl: './manage-vehicle.component.html',
  styleUrls: ['./manage-vehicle.component.scss']
})
export class ManageVehicleComponent implements OnInit {

  title?: string;

  vehicleForm = new FormGroup<VehicleForm>({
    make: new FormControl('', [Validators.required] && {nonNullable: true}),
    model: new FormControl('', [Validators.required] && {nonNullable: true}),
    image: new FormControl(null)
  });

  constructor() {
  }
  ngOnInit(): void {
  }

  saveVehicle(): void {

  }
}
