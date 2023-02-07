import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../entities/vehicle';
import { environment } from '../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class VehicleRestApiService {
	constructor(private http: HttpClient) {}

	getAllVehicles(): Observable<Vehicle[]> {
		return this.http.get<Vehicle[]>(`${environment.apiUrl}/vehicle`);
	}

	getVehicle(id: number): Observable<Vehicle> {
		return this.http.get<Vehicle>(`${environment.apiUrl}/vehicle/${id}`);
	}
	createVehicle(vehicle: Vehicle): Observable<Vehicle> {
		return this.http.post<Vehicle>(`${environment.apiUrl}/vehicle`, vehicle);
	}
	updateVehicle(vehicle: Vehicle): Observable<Vehicle> {
		return this.http.put<Vehicle>(`${environment.apiUrl}/vehicle/${vehicle.id}`, vehicle);
	}
}
