import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Constants } from '../config/constants';
import { NominatimReverse } from '../entities/nominatim-reverse';

@Injectable({
	providedIn: 'root',
})
export class NominatimRestApiService {
	constructor(private http: HttpClient) {}

	getCountryFromLatLon(lat: number, lon: number): Observable<NominatimReverse> {
		return this.http.get<NominatimReverse>(
			`${Constants.NOMINATIM_API_HOST_ADDRESS}/reverse.php?lat=${lat}&lon=${lon}&zoom=5&format=jsonv2&accept-language=sl`
		);
	}
}
