import { EventEmitter, Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class SelectPetrolStationLocationService {
	petrolStationLocation = new EventEmitter<string[]>();
}
