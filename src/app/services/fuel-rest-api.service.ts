import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Constants } from '../config/constants';
import { Fuel } from '../entities/fuel';

@Injectable({
	providedIn: 'root',
})
export class FuelRestApiService {
	constructor(private http: HttpClient) {}

	getAllFuelsByVehicleId(vehicleId: number): Observable<Fuel[]> {
		return this.http.get<Fuel[]>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'fuel')
		);
	}

	saveNewFuel(vehicleId: number, fuel: Fuel): Observable<Fuel> {
		return this.http.post<Fuel>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'fuel'),
			fuel
		);
	}
}
