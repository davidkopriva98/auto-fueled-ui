import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { PetrolStation } from '../entities/petrol-station';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationRestApiService {
	getAllPetrolStationsUrl = `${environment.apiUrl}/petrol-station`;
	private http = inject(HttpClient);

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
