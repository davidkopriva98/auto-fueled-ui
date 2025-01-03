import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Consumption } from '../entities/consumption';
import { ConsumptionStatistics } from '../entities/consumption-statistics';
import { environment } from '../../environments/environment';
import { CreateConsumption } from '../entities/create-consumption';
import { ConsumptionResponse } from '../entities/consumption-response';
import { ConsumptionBareBone } from '../entities/consumption-bare-bone';
import { ConsumptionAndStopEntity } from '../fuel/entities/consumption-and-stop-entity';

@Injectable({
	providedIn: 'root',
})
export class ConsumptionRestApiService {
	constructor(private http: HttpClient) {}

	getConsumptionById(vehicleId: number, consumptionId: number): Observable<Consumption> {
		return this.http.get<Consumption>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/${consumptionId}`);
	}

	getConsumptionStatistics(vehicleId: number): Observable<ConsumptionStatistics> {
		return this.http.get<ConsumptionStatistics>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/statistics`);
	}

	getAllConsumptionsByVehicleId(
		vehicleId: number,
		sort: string,
		page: number | undefined = undefined,
		pageSize: number | undefined = undefined,
	): Observable<ConsumptionResponse> {
		let params = new HttpParams().append('sortDirection', sort);
		if (page !== undefined) {
			params = params.append('page', page);
			if (pageSize !== undefined) {
				params = params.append('pageSize', pageSize);
			}
		}
		return this.http.get<ConsumptionResponse>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption`, {
			params: params,
		});
	}

	getAllBareBoneConsumptionsByVehicleId(vehicleId: number): Observable<ConsumptionBareBone[]> {
		return this.http.get<ConsumptionBareBone[]>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/barebone`);
	}

	getLatestConsumptionByVehicleId(vehicleId: number): Observable<Consumption> {
		return this.http.get<Consumption>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/latest`);
	}

	saveNewConsumption(vehicleId: number, consumption: ConsumptionAndStopEntity): Observable<Consumption> {
		return this.http.post<Consumption>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption`, consumption);
	}

	updateConsumption(vehicleId: number, consumption: CreateConsumption): Observable<Consumption> {
		return this.http.put<Consumption>(
			`${environment.apiUrl}/vehicle/${vehicleId}/consumption/${consumption.id}`,
			consumption,
		);
	}

	deleteConsumption(vehicleId: number, consumptionId: number): Observable<HttpResponse<any>> {
		return this.http.delete(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/${consumptionId}`, {
			observe: 'response',
		});
	}
}
