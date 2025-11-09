import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Severity } from '../../entities/severity';

@Injectable({
	providedIn: 'root',
})
export class SeverityRestApiService {
	private http = inject(HttpClient);

	getSeverities(vehicleId: number): Observable<Severity[]> {
		return this.http.get<Severity[]>(`${environment.apiUrl}/vehicle/${vehicleId}/severity`);
	}

	postSeverity(vehicleId: number, severity: Severity): Observable<Severity> {
		return this.http.post<Severity>(`${environment.apiUrl}/vehicle/${vehicleId}/severity`, severity);
	}

	updateSeverity(vehicleId: number, severity: Severity): Observable<Severity> {
		return this.http.put<Severity>(`${environment.apiUrl}/vehicle/${vehicleId}/severity/${severity.id}`, severity);
	}

	deleteSeverity(vehicleId: number, severityId: number): Observable<Severity> {
		return this.http.delete<Severity>(`${environment.apiUrl}/vehicle/${vehicleId}/severity/${severityId}`);
	}
}
