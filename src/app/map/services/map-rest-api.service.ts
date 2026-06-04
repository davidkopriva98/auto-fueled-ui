import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { GhRoute } from '../entities/gh-route';
import { LatLong } from '../entities/lat-lon';
import { NominatimGeocode } from '../entities/nominatim-geocode';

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

	getDirections(
		from: LatLong,
		to: LatLong,
		omitMotorways: boolean,
		waypoints?: LatLong[],
	): Observable<HttpResponse<GhRoute[]>> {
		let params = new HttpParams()
			.set('fromLat', from.latitude!)
			.set('fromLon', from.longitude!)
			.set('toLat', to.latitude!)
			.set('toLon', to.longitude!);

		if (waypoints && waypoints.length > 0) {
			params = params.set(
				'waypoints',
				waypoints?.map((waypoint) => `${waypoint.latitude};${waypoint.longitude}`).join(','),
			);
		}
		if (omitMotorways) {
			params = params.set('omitMotorway', 'true');
		}

		return this.http.get<GhRoute[]>(`${environment.apiUrl}/map/directions`, { params: params, observe: 'response' });
	}
}
