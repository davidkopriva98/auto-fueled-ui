import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { TyreChange } from '../entities/tyre-change';

@Injectable({
	providedIn: 'root',
})
export class TyreChangeRestApiService {
	private http = inject(HttpClient);

	getTyreChangesUrl = (vehicleId: number) => `${environment.apiUrl}/vehicle/${vehicleId}/tyre-change`;

	getTyreChanges(vehicleId: number): Observable<TyreChange[]> {
		return this.http.get<TyreChange[]>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre-change`);
	}

	getTyreChange(vehicleId: number, tyreChangeId: number): Observable<TyreChange> {
		return this.http.get<TyreChange>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre-change/${tyreChangeId}`);
	}

	createTyreChange(vehicleId: number, tyreChange: TyreChange): Observable<TyreChange> {
		return this.http.post<TyreChange>(`${environment.apiUrl}/vehicle/${vehicleId}/tyre-change`, tyreChange);
	}

	updateTyreChange(vehicleId: number, tyreChangeId: number, tyreChange: TyreChange): Observable<TyreChange> {
		return this.http.put<TyreChange>(
			`${environment.apiUrl}/vehicle/${vehicleId}/tyre-change/${tyreChangeId}`,
			tyreChange,
		);
	}
}
