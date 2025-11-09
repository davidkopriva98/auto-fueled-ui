import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Consumption } from '../entities/consumption';
import { ConsumptionBareBone } from '../entities/consumption-bare-bone';
import { ConsumptionResponse } from '../entities/consumption-response';
import { ConsumptionStatistics } from '../entities/consumption-statistics';
import { CreateConsumption } from '../entities/create-consumption';
import { ConsumptionAndStopEntity } from '../fuel/entities/consumption-and-stop-entity';

@Injectable({
	providedIn: 'root',
})
export class ConsumptionRestApiService {
	private http = inject(HttpClient);

	getConsumptionById(vehicleId: number, consumptionId: number): Observable<Consumption> {
		return this.http.get<Consumption>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/${consumptionId}`);
	}

	getConsumptionStatistics(vehicleId: number): Observable<ConsumptionStatistics> {
		return this.http.get<ConsumptionStatistics>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/statistics`);
	}

	getAllConsumptionsByVehicleIdUrl = (vehicleId: number) => `${environment.apiUrl}/vehicle/${vehicleId}/consumption`;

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

	deleteConsumption(vehicleId: number, consumptionId: number): Observable<HttpResponse<never>> {
		return this.http.delete<never>(`${environment.apiUrl}/vehicle/${vehicleId}/consumption/${consumptionId}`, {
			observe: 'response',
		});
	}
}
