import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AllCostsResponse } from '../entities/all-costs-response';
import { Cost } from '../entities/cost';
import { CostDetailsResponse } from '../entities/cost-details-response';

@Injectable({
	providedIn: 'root',
})
export class CostRestApiService {
	private http = inject(HttpClient);

	getAllCosts(
		vehicleId: number,
		searchKey: string | undefined,
		page: number,
		pageSize: number,
		type: number | undefined,
	): Observable<HttpResponse<AllCostsResponse>> {
		let params = new HttpParams().set('page', page).set('pageSize', pageSize);

		if (searchKey) {
			params = params.set('searchKey', searchKey);
		}
		if (type) {
			params = params.set('type', type);
		}

		return this.http.get<AllCostsResponse>(`${environment.apiUrl}/vehicle/${vehicleId}/costs/cost`, {
			observe: 'response',
			params: params,
		});
	}

	getCost(vehicleId: number, costId: number): Observable<HttpResponse<CostDetailsResponse>> {
		return this.http.get<CostDetailsResponse>(`${environment.apiUrl}/vehicle/${vehicleId}/costs/cost/${costId}`, {
			observe: 'response',
		});
	}

	createNewCost(vehicleId: number, cost: Cost): Observable<HttpResponse<object>> {
		return this.http.post(`${environment.apiUrl}/vehicle/${vehicleId}/costs/cost`, cost, { observe: 'response' });
	}

	updateCost(vehicleId: number, costId: number, cost: Cost): Observable<HttpResponse<object>> {
		return this.http.put(`${environment.apiUrl}/vehicle/${vehicleId}/costs/cost/${costId}`, cost, {
			observe: 'response',
		});
	}
}
