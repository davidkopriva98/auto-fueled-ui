import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Consumption } from '../entities/consumption';
import { ConsumptionStatistics } from '../entities/consumption-statistics';
import { environment } from '../../environments/environment';
import { CreateConsumption } from '../entities/create-consumption';

@Injectable({
	providedIn: 'root',
})
export class ConsumptionRestApiService {
	constructor(private http: HttpClient) {}

	getConsumptionsById(vehicleId: number, consumptionId: number): Observable<Consumption> {
		return this.http.get<Consumption>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/${consumptionId}`);
	}

	getConsumptionStatistics(vehicleId: number): Observable<ConsumptionStatistics> {
		return this.http.get<ConsumptionStatistics>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/statistics`);
	}

	getAllConsumptionsByVehicleId(vehicleId: number): Observable<Consumption[]> {
		return this.http.get<Consumption[]>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption`);
	}

	getLatestConsumptionByVehicleId(vehicleId: number): Observable<Consumption> {
		return this.http.get<Consumption>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/latest`);
	}

	saveNewConsumption(vehicleId: number, consumption: CreateConsumption): Observable<Consumption> {
		return this.http.post<Consumption>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption`, consumption);
	}

	updateConsumption(vehicleId: number, consumption: CreateConsumption): Observable<Consumption> {
		return this.http.put<Consumption>(
			`${environment.apiUrl}/vehicle/${vehicleId}/consumption/${consumption.id}`,
			consumption
		);
	}
}
