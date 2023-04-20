import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { NearestFuelPrices } from '../entities/nearest-fuel-prices';

@Injectable({
	providedIn: 'root',
})
export class NearestFuelPricesRestApiService {
	constructor(private http: HttpClient) {}

	getNearestFuelPrice(lat: number, lon: number, radius = 1500): Observable<NearestFuelPrices[]> {
		let params = new HttpParams();
		params = params.set('lat', lat.toString()).set('lng', lon.toString()).set('radius', radius.toString());

		return this.http.get<NearestFuelPrices[]>(`${environment.apiUrl}/goriva/search`, { params: params });
	}
}
