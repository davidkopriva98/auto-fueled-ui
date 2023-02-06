import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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

	getAllBasicPetrolStations(): Observable<PetrolStation[]> {
		return this.http.get<PetrolStation[]>(`${environment.apiUrl}/petrol-station/basic`);
	}

	getAllPetrolStations(): Observable<PetrolStation[]> {
		return this.http.get<PetrolStation[]>(`${environment.apiUrl}/petrol-station`);
	}

	createPetrolStation(petrolStation: PetrolStation): Observable<PetrolStation> {
		return this.http.post<PetrolStation>(`${environment.apiUrl}/petrol-station`, petrolStation);
	}

	updatePetrolStation(petrolStationId: number, petrolStation: PetrolStation): Observable<PetrolStation> {
		return this.http.put<PetrolStation>(`${environment.apiUrl}/petrol-station/${petrolStationId}`, petrolStation);
	}
}
