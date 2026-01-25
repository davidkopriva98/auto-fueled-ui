import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Route } from '../entities/route';

@Injectable({
	providedIn: 'root',
})
export class RoutesRestApiService {
	getAllRoutesUrl = `${environment.apiUrl}/routes`;
	getAllRouteLocationsUrl = `${environment.apiUrl}/routes/locations`;
	private http = inject(HttpClient);

	createRoute(route: Route): Observable<HttpResponse<Route>> {
		return this.http.post<Route>(`${environment.apiUrl}/routes`, route, { observe: 'response' });
	}

	createTemporaryRoute(vehicleId: number, route: Route): Observable<HttpResponse<object>> {
		return this.http.post<Route>(`${environment.apiUrl}/routes/connect/${vehicleId}`, route, { observe: 'response' });
	}

	deleteRoute(id: number): Observable<HttpResponse<object>> {
		return this.http.delete(`${environment.apiUrl}/routes/${id}`, { observe: 'response' });
	}

	unlinkRoute(routeId: number, vehicleId: number): Observable<HttpResponse<object>> {
		const params = new HttpParams().append('routeId', routeId).append('vehicleId', vehicleId);
		return this.http.get(`${environment.apiUrl}/routes/unlink`, { observe: 'response', params: params });
	}

	linkRoute(routeId: number, vehicleId: number): Observable<HttpResponse<object>> {
		return this.http.post(`${environment.apiUrl}/routes/${routeId}/link/${vehicleId}`, {}, { observe: 'response' });
	}
}
