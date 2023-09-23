import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PetrolStation } from '../entities/petrol-station';
import { environment } from '../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationRestApiService {
	constructor(private http: HttpClient) {}

	getPetrolStation(petrolStationId: number): Observable<PetrolStation> {
		return this.http.get<PetrolStation>(`${environment.apiUrl}/petrol-station/${petrolStationId}`);
	}

	getAllPetrolStations(sortOnlyByBrand?: boolean): Observable<PetrolStation[]> {
		let params: HttpParams = new HttpParams();
		if (sortOnlyByBrand !== undefined && !sortOnlyByBrand) {
			params = params.set('sortOnlyByBrand', false);
		}
		return this.http.get<PetrolStation[]>(`${environment.apiUrl}/petrol-station`, { params: params });
	}

	createPetrolStation(petrolStation: PetrolStation): Observable<PetrolStation> {
		return this.http.post<PetrolStation>(`${environment.apiUrl}/petrol-station`, petrolStation);
	}

	updatePetrolStation(petrolStationId: number, petrolStation: PetrolStation): Observable<PetrolStation> {
		return this.http.put<PetrolStation>(`${environment.apiUrl}/petrol-station/${petrolStationId}`, petrolStation);
	}
}
