import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Vehicle } from '../../entities/vehicle';

@Injectable({
	providedIn: 'root',
})
export class VehicleRestApiService {
	getAllVehiclesUrl = `${environment.apiUrl}/vehicle`;
	private http = inject(HttpClient);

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

	vehicleLinkedRoutesUrl = (vehicleId: number) => `${environment.apiUrl}/vehicle/${vehicleId}/linked-routes`;

	vehicleStatisticsUrl = (vehicleId: number, period: string) =>
		`${environment.apiUrl}/vehicle/${vehicleId}/statistics?period=${encodeURIComponent(period)}`;
}
