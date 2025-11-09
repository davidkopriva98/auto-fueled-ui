import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

@Injectable({
	providedIn: 'root',
})
export class FilesRestApiService {
	private http = inject(HttpClient);

	downloadFile(fileName: string): Observable<Blob> {
		return this.http.get(`${environment.apiUrl}/files/file`, {
			params: new HttpParams().set('fileName', fileName),
			responseType: 'blob',
		});
	}

	deleteFile(fileName: string): Observable<HttpResponse<object>> {
		return this.http.delete(`${environment.apiUrl}/files/file`, {
			observe: 'response',
			params: new HttpParams().set('fileName', fileName),
		});
	}

	uploadFile(file: File, type: string, id: number): Observable<HttpResponse<object>> {
		const formData = new FormData();
		formData.append('file', file);
		return this.http.post(`${environment.apiUrl}/files/file`, formData, {
			observe: 'response',
			params: new HttpParams().set('type', type).set('id', id),
		});
	}
}
