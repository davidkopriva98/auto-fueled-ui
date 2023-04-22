import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { TyreChange } from '../entities/tyre-change';

@Injectable({
	providedIn: 'root',
})
export class TyreChangeRestApiService {
	constructor(private http: HttpClient) {}

	getTyreChanges(vehicleId: number): Observable<TyreChange[]> {
		return this.http.get<TyreChange[]>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre-replace`);
	}
	getTyreChange(vehicleId: number, tyreChangeId: number): Observable<TyreChange> {
		return this.http.get<TyreChange>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre-replace/${tyreChangeId}`);
	}
	createTyreChange(vehicleId: number, tyreChange: TyreChange): Observable<TyreChange> {
		return this.http.post<TyreChange>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre-replace`, tyreChange);
	}
	updateTyreChange(vehicleId: number, tyreChangeId: number, tyreChange: TyreChange): Observable<TyreChange> {
		return this.http.put<TyreChange>(
			`${environment.apiUrl}/vehicle/${vehicleId}/tyre-replace/${tyreChangeId}`,
			tyreChange
		);
	}
}
