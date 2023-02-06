import { Injectable } from '@angular/core';

@Injectable()
export class Constants {
	public static readonly API_HOST_ADDRESS = 'http://localhost:7224/api';
	public static readonly NOMINATIM_API_HOST_ADDRESS = 'https://nominatim.openstreetmap.org';
}
