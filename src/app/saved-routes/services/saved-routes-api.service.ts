import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SavedRoute } from '../entities/saved-route';
import { environment } from '../../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class SavedRoutesApiService {
	private http = inject(HttpClient);

	getAllSavedRoutes(): Observable<HttpResponse<SavedRoute[]>> {
		return this.http.get<SavedRoute[]>(`${environment.apiUrl}/saved-route`, { observe: 'response' });
	}

	getSavedRoute(id: number): Observable<HttpResponse<SavedRoute>> {
		return this.http.get<SavedRoute>(`${environment.apiUrl}/saved-route/${id}`, { observe: 'response' });
	}

	createSaveRoute(savedRoute: SavedRoute): Observable<HttpResponse<SavedRoute>> {
		return this.http.post<SavedRoute>(`${environment.apiUrl}/saved-route`, savedRoute, { observe: 'response' });
	}

	deleteSavedRoute(id: number): Observable<HttpResponse<object>> {
		return this.http.delete(`${environment.apiUrl}/saved-route/${id}`, { observe: 'response' });
	}

	updateSaveRoute(id: number, savedRoute: SavedRoute): Observable<HttpResponse<SavedRoute>> {
		return this.http.put<SavedRoute>(`${environment.apiUrl}/saved-route/${id}`, savedRoute, { observe: 'response' });
	}
}
