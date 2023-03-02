import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { PetrolStation } from '../entities/petrol-station';
import { PetrolStationRestApiService } from '../services/petrol-station-rest-api.service';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationsResolver implements Resolve<PetrolStation[]> {
	constructor(private petrolStationApi: PetrolStationRestApiService) {}
	resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<PetrolStation[]> {
		return this.petrolStationApi.getAllPetrolStations();
	}
}
