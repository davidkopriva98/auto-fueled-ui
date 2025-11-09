import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class InfoRestApiService {
	getInfoUrl = `${environment.apiUrl}/info`;
	private http = inject(HttpClient);

	getInfo(): Observable<string> {
		return this.http.get(`${environment.apiUrl}/info`, {
			responseType: 'text',
		});
	}
}
