import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PetrolStation } from '../entities/petrol-station';
import { Constants } from '../config/constants';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationRestApiService {
	constructor(private http: HttpClient) {}

	getPetrolStation(petrolStationId: number): Observable<PetrolStation> {
		return this.http.get<PetrolStation>(`${Constants.API_HOST_ADDRESS}/petrol-station/${petrolStationId}`);
	}

	getAllBasicPetrolStations(): Observable<PetrolStation[]> {
		return this.http.get<PetrolStation[]>(`${Constants.API_HOST_ADDRESS}/petrol-station/basic`);
	}

	getAllPetrolStations(): Observable<PetrolStation[]> {
		return this.http.get<PetrolStation[]>(`${Constants.API_HOST_ADDRESS}/petrol-station`);
	}

	createPetrolStation(petrolStation: PetrolStation): Observable<PetrolStation> {
		return this.http.post<PetrolStation>(`${Constants.API_HOST_ADDRESS}/petrol-station`, petrolStation);
	}

	updatePetrolStation(petrolStationId: number, petrolStation: PetrolStation): Observable<PetrolStation> {
		return this.http.put<PetrolStation>(
			`${Constants.API_HOST_ADDRESS}/petrol-station/${petrolStationId}`,
			petrolStation
		);
	}
}
