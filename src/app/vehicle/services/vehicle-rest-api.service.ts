import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../../entities/vehicle';
import { environment } from '../../../environments/environment';
import { Trip } from '../../trips/entities/trip';

@Injectable({
	providedIn: 'root',
})
export class VehicleRestApiService {
	constructor(private http: HttpClient) {}

	getAllVehicles(): Observable<HttpResponse<Vehicle[]>> {
		return this.http.get<Vehicle[]>(`${environment.apiUrl}/vehicle`, { observe: 'response' });
	}

	getVehicle(id: number, includeImage?: boolean): Observable<Vehicle> {
		let params = new HttpParams();
		if (includeImage !== undefined) {
			params = params.append('includeImage', includeImage);
		}
		return this.http.get<Vehicle>(`${environment.apiUrl}/vehicle/${id}`, { params: params });
	}

	createVehicle(vehicle: Vehicle): Observable<Vehicle> {
		return this.http.post<Vehicle>(`${environment.apiUrl}/vehicle`, vehicle);
	}

	updateVehicle(vehicle: Vehicle): Observable<Vehicle> {
		return this.http.put<Vehicle>(`${environment.apiUrl}/vehicle/${vehicle.id}`, vehicle);
	}

	getVehicleTrips(id: number): Observable<HttpResponse<Trip[]>> {
		return this.http.get<Trip[]>(`${environment.apiUrl}/vehicle/${id}/trips`, { observe: 'response' });
	}

	vehicleTripsUrl = (vehicleId: number) => `${environment.apiUrl}/vehicle/${vehicleId}/trips`;

	saveVehicleTrips(vehicleId: number, ids: number[]): Observable<HttpResponse<number>> {
		return this.http.post<number>(`${environment.apiUrl}/vehicle/${vehicleId}/trips`, ids, { observe: 'response' });
	}
}
