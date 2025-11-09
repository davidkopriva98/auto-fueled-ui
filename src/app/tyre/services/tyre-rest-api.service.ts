import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Tyre } from '../entities/tyre';
import { TyreResponse } from '../entities/tyre-response';

@Injectable({
	providedIn: 'root',
})
export class TyreRestApiService {
	private http = inject(HttpClient);

	getTyresUrl = (vehicleId: number) => `${environment.apiUrl}/vehicle/${vehicleId}/tyre`;

	getTyres(vehicleId: number): Observable<TyreResponse> {
		return this.http.get<TyreResponse>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre`);
	}

	getTyre(vehicleId: number, tyreId: number): Observable<Tyre> {
		return this.http.get<Tyre>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre/${tyreId}`);
	}

	createTyre(vehicleId: number, tyre: Tyre): Observable<Tyre[]> {
		return this.http.post<Tyre[]>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre`, tyre);
	}

	updateTyre(vehicleId: number, tyreId: number, tyre: Tyre): Observable<Tyre> {
		return this.http.put<Tyre>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre/${tyreId}`, tyre);
	}
}
