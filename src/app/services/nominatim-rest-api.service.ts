import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NominatimReverse } from '../entities/nominatim-reverse';
import { environment } from '../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class NominatimRestApiService {
	constructor(private http: HttpClient) {}

	getCountryFromLatLon(lat: number, lon: number): Observable<NominatimReverse> {
		return this.http.get<NominatimReverse>(
			`${environment.nominatimUrl}/reverse.php?lat=${lat}&lon=${lon}&zoom=10&format=jsonv2&accept-language=sl`
		);
	}
}
