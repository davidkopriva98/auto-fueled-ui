import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Tyre } from '../entities/tyre';
import { TyreResponse } from '../entities/tyre-response';

@Injectable({
	providedIn: 'root',
})
export class TyreRestApiService {
	constructor(private http: HttpClient) {}

	getTyres(vehicleId: number): Observable<TyreResponse> {
		return this.http.get<TyreResponse>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre`);
	}
	getTyre(vehicleId: number, tyreId: number): Observable<Tyre> {
		return this.http.get<Tyre>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre/${tyreId}`);
	}
	createTyre(vehicleId: number, tyre: Tyre): Observable<Tyre> {
		return this.http.post<Tyre>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre`, tyre);
	}
	updateTyre(vehicleId: number, tyreId: number, tyre: Tyre): Observable<Tyre> {
		return this.http.put<Tyre>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre/${tyreId}`, tyre);
	}
	updateTyreDistance(vehicleId: number, tyreId: number, distance: number): Observable<Tyre> {
		const params = new HttpParams().append('distanceDriven', distance);
		return this.http.patch<Tyre>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre/${tyreId}`, null, { params: params });
	}
}
