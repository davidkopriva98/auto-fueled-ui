import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { environment } from '../../../environments/environment';
import { ReceiptOcrResponse } from '../entities/receipt-ocr-response';
import { ReceiptService } from './receipt.service';

describe('ReceiptService', () => {
	let service: ReceiptService;
	let httpMock: HttpTestingController;

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [provideHttpClient(), provideHttpClientTesting()],
		});
		service = TestBed.inject(ReceiptService);
		httpMock = TestBed.inject(HttpTestingController);
	});

	afterEach(() => {
		httpMock.verify();
	});

	it('posts resized image as multipart form data with extended timeout header', async () => {
		const fakeFile = new File(['image-bytes'], 'photo.png', { type: 'image/png' });
		const resizedBlob = new Blob(['resized-bytes'], { type: 'image/jpeg' });
		vi.spyOn(service, 'resizeImage').mockResolvedValue(resizedBlob);

		const mockResponse: ReceiptOcrResponse = {
			date: '2026-12-28T10:15:00',
			litres: 42.5,
			pricePerLitre: 1.489,
			totalPrice: 63.28,
			warnings: [],
		};

		let received: ReceiptOcrResponse | undefined;
		const requestPromise = new Promise<void>((resolve, reject) => {
			service.parseReceipt(fakeFile).subscribe({
				next: (res) => {
					received = res;
					resolve();
				},
				error: reject,
			});
		});

		await Promise.resolve();
		const req = httpMock.expectOne(`${environment.apiUrl}/receipt/parse`);
		expect(req.request.method).toBe('POST');
		expect(req.request.headers.get('X-Timeout')).toBe('45000');
		expect(req.request.body).toBeInstanceOf(FormData);
		expect((req.request.body as FormData).get('file')).toBeInstanceOf(Blob);

		req.flush(mockResponse);
		await requestPromise;

		expect(received).toEqual(mockResponse);
	});
});
