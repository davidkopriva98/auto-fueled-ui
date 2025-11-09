import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Coordinate } from 'ol/coordinate';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { GHRoute } from '../entities/GHRoute';
import { NominatimGeocode } from '../entities/NominatimGeocode';

@Injectable({
	providedIn: 'root',
})
export class MapRestApiService {
	private http = inject(HttpClient);

	getGeocode(address: string): Observable<HttpResponse<NominatimGeocode[]>> {
		const params = new HttpParams().set('address', address);
		return this.http.get<NominatimGeocode[]>(`${environment.apiUrl}/map/geocoding`, {
			params: params,
			observe: 'response',
		});
	}

	getReverseGeocode(lat: number, lon: number, zoom?: number): Observable<HttpResponse<NominatimGeocode>> {
		let params = new HttpParams().set('lat', lat).set('lon', lon);
		if (zoom) {
			params = params.set('zoom', zoom);
		}
		return this.http.get<NominatimGeocode>(`${environment.apiUrl}/map/geocoding/reverse`, {
			params: params,
			observe: 'response',
		});
	}

	getDirections(from: Coordinate, to: Coordinate, waypoint?: Coordinate): Observable<HttpResponse<GHRoute[]>> {
		let params = new HttpParams()
			.set('fromLat', from[1])
			.set('fromLon', from[0])
			.set('toLat', to[1])
			.set('toLon', to[0]);

		if (waypoint) {
			params = params.set('waypointLat', waypoint[1]).set('waypointLon', waypoint[0]);
		}

		return this.http.get<GHRoute[]>(`${environment.apiUrl}/map/directions`, { params: params, observe: 'response' });
	}
}
