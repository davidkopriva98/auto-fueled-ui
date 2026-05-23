import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Vehicle } from '../../entities/vehicle';
import { Route } from '../../routes/entities/route';

@Injectable({
	providedIn: 'root',
})
export class VehicleRestApiService {
	getAllVehiclesUrl = `${environment.apiUrl}/vehicle`;
	getAllArchivedVehiclesUrl = `${environment.apiUrl}/vehicle/archived`;
	getAllBasicVehiclesUrl = `${environment.apiUrl}/vehicle/basic`;
	private http = inject(HttpClient);

	getAllVehicles(): Observable<HttpResponse<Vehicle[]>> {
		return this.http.get<Vehicle[]>(`${environment.apiUrl}/vehicle`, { observe: 'response' });
	}

	getVehicleUrl = (id: number) => `${environment.apiUrl}/vehicle/${id}`;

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

	patchVehicleArchived(id: number, archived: boolean): Observable<Vehicle> {
		return this.http.patch<Vehicle>(`${environment.apiUrl}/vehicle/${id}/archived`, { archived });
	}

	getVehicleLinkedRoutes(id: number): Observable<HttpResponse<Route[]>> {
		return this.http.get<Route[]>(`${environment.apiUrl}/vehicle/${id}/linked-routes`, { observe: 'response' });
	}

	vehicleLinkedRoutesUrl = (vehicleId: number) => `${environment.apiUrl}/vehicle/${vehicleId}/linked-routes`;
}
