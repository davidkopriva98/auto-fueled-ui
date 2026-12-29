import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { from, Observable, switchMap } from 'rxjs';

import { environment } from '../../../environments/environment';
import { ReceiptOcrResponse } from '../entities/receipt-ocr-response';

@Injectable({
	providedIn: 'root',
})
export class ReceiptService {
	private readonly http = inject(HttpClient);

	parseReceipt(file: File): Observable<ReceiptOcrResponse> {
		return from(this.resizeImage(file)).pipe(
			switchMap((blob) => {
				const formData = new FormData();
				formData.append('file', blob, 'receipt.jpg');
				const headers = new HttpHeaders({ 'X-Timeout': '45000' });
				return this.http.post<ReceiptOcrResponse>(`${environment.apiUrl}/receipt/parse`, formData, { headers });
			}),
		);
	}

	async resizeImage(file: File, maxDimension = 1280, quality = 0.82): Promise<Blob> {
		let objectUrl: string | undefined;
		try {
			objectUrl = URL.createObjectURL(file);
			const image = await this.loadImage(objectUrl);

			const { width, height } = image;
			const longestEdge = Math.max(width, height);
			const scale = longestEdge > maxDimension ? maxDimension / longestEdge : 1;
			const targetWidth = Math.max(1, Math.round(width * scale));
			const targetHeight = Math.max(1, Math.round(height * scale));

			const canvas = document.createElement('canvas');
			canvas.width = targetWidth;
			canvas.height = targetHeight;

			const context = canvas.getContext('2d');
			if (!context) {
				return file;
			}
			context.drawImage(image, 0, 0, targetWidth, targetHeight);

			const resized = await new Promise<Blob | null>((resolve) => {
				canvas.toBlob((blob) => resolve(blob), 'image/jpeg', quality);
			});
			return resized ?? file;
		} catch {
			return file;
		} finally {
			if (objectUrl) {
				URL.revokeObjectURL(objectUrl);
			}
		}
	}

	private loadImage(src: string): Promise<HTMLImageElement> {
		return new Promise((resolve, reject) => {
			const image = new Image();
			image.onload = () => resolve(image);
			image.onerror = () => reject(new Error('Failed to load receipt image.'));
			image.src = src;
		});
	}
}
