import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../entities/vehicle';
import { Constants } from '../config/constants';

@Injectable({
	providedIn: 'root',
})
export class VehicleRestApiService {
	constructor(private http: HttpClient) {}

	getAllVehicles(): Observable<Vehicle[]> {
		return this.http.get<Vehicle[]>(Constants.API_HOST_ADDRESS.concat('/', 'vehicle'));
	}

	getVehicle(id: number): Observable<Vehicle> {
		return this.http.get<Vehicle>(Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', id.toString()));
	}
	createVehicle(vehicle: Vehicle): Observable<Vehicle> {
		return this.http.post<Vehicle>(Constants.API_HOST_ADDRESS.concat('/', 'vehicle'), vehicle);
	}
}
