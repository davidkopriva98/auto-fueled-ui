import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { CostType } from '../entities/cost-type';

@Injectable({
	providedIn: 'root',
})
export class CostTypeRestApiService {
	getAllCostTypesUrl = `${environment.apiUrl}/costs/type`;
	private http = inject(HttpClient);

	getAllCostTypes(): Observable<HttpResponse<CostType[]>> {
		return this.http.get<CostType[]>(`${environment.apiUrl}/costs/type`, { observe: 'response' });
	}

	postCostType(costType: CostType): Observable<HttpResponse<CostType>> {
		return this.http.post<CostType>(`${environment.apiUrl}/costs/type`, costType, { observe: 'response' });
	}

	putCostType(costTypeId: number, costType: CostType): Observable<HttpResponse<CostType>> {
		return this.http.put<CostType>(`${environment.apiUrl}/costs/type/${costTypeId}`, costType, { observe: 'response' });
	}

	deleteCostType(costTypeId: number): Observable<HttpResponse<object>> {
		return this.http.delete(`${environment.apiUrl}/costs/type/${costTypeId}`, { observe: 'response' });
	}
}
