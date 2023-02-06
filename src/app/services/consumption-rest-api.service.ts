import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Constants } from '../config/constants';
import { Consumption } from '../entities/consumption';
import { ConsumptionStatistics } from '../entities/consumption-statistics';

@Injectable({
	providedIn: 'root',
})
export class ConsumptionRestApiService {
	constructor(private http: HttpClient) {}

	getConsumptionsById(vehicleId: number, consumptionId: number): Observable<Consumption> {
		return this.http.get<Consumption>(
			`${Constants.API_HOST_ADDRESS}/vehicle/${vehicleId}/consumption/${consumptionId}`
		);
	}

	getConsumptionStatistics(vehicleId: number): Observable<ConsumptionStatistics> {
		return this.http.get<ConsumptionStatistics>(
			`${Constants.API_HOST_ADDRESS}/vehicle/${vehicleId}/consumption/statistics`
		);
	}

	getAllConsumptionsByVehicleId(vehicleId: number): Observable<Consumption[]> {
		return this.http.get<Consumption[]>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'consumption')
		);
	}

	getLatestConsumptionByVehicleId(vehicleId: number): Observable<Consumption> {
		return this.http.get<Consumption>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'consumption', '/', 'latest')
		);
	}

	saveNewConsumption(vehicleId: number, fuel: Consumption): Observable<Consumption> {
		return this.http.post<Consumption>(
			Constants.API_HOST_ADDRESS.concat('/', 'vehicle', '/', vehicleId.toString(), '/', 'consumption'),
			fuel
		);
	}
}
