import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stop } from '../entities/stop';
import { Constants } from '../config/constants';

@Injectable({
	providedIn: 'root',
})
export class StopRestApiService {
	constructor(private http: HttpClient) {}

	getStop(vehicleId: number, stopId: number): Observable<Stop> {
		return this.http.get<Stop>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'stop', '/', stopId.toString())
		);
	}

	getDanglingStop(vehicleId: number): Observable<Stop[]> {
		return this.http.get<Stop[]>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'stop', '/', 'dangling')
		);
	}
	saveStop(vehicleId: number, stop: Stop): Observable<Stop> {
		return this.http.post<Stop>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'stop'),
			stop
		);
	}
	updateStop(vehicleId: number, stopId: number, stop: Stop): Observable<Stop> {
		return this.http.put<Stop>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'stop', '/', stopId.toString()),
			stop
		);
	}

	updateMultipleStops(vehicleId: number, consumptionId: number, ids: number[]): Observable<number> {
		return this.http.put<number>(
			Constants.API_HOST_ADDRESS.concat(
				'/',
				'vehicle',
				'/',
				vehicleId.toString(),
				'/',
				'stop',
				'/',
				'connect',
				'/',
				'consumption',
				'/',
				consumptionId.toString()
			),
			{ stopIds: ids }
		);
	}
}
