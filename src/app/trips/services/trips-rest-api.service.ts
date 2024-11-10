import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../entities/trip';
import { environment } from '../../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class TripsRestApiService {
	private http = inject(HttpClient);

	getAllTrips(): Observable<HttpResponse<Trip[]>> {
		return this.http.get<Trip[]>(`${environment.apiUrl}/trip`, { observe: 'response' });
	}

	getTrip(id: number): Observable<HttpResponse<Trip>> {
		return this.http.get<Trip>(`${environment.apiUrl}/trip/${id}`, { observe: 'response' });
	}

	createTrip(trip: Trip): Observable<HttpResponse<Trip>> {
		return this.http.post<Trip>(`${environment.apiUrl}/trip`, trip, { observe: 'response' });
	}

	createTemporaryTrip(vehicleId: number, trip: Trip): Observable<HttpResponse<object>> {
		return this.http.post<Trip>(`${environment.apiUrl}/trip/connect/${vehicleId}`, trip, { observe: 'response' });
	}

	deleteTrip(id: number): Observable<HttpResponse<object>> {
		return this.http.delete(`${environment.apiUrl}/trip/${id}`, { observe: 'response' });
	}

	updateTrip(id: number, savedRoute: Trip): Observable<HttpResponse<Trip>> {
		return this.http.put<Trip>(`${environment.apiUrl}/trip/${id}`, savedRoute, { observe: 'response' });
	}
}
