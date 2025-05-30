import { Injectable } from '@angular/core';
import { StoredFile } from '../../entities/stored-file';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationLogosHolderService {
	private _petrolStationLogos = new Map<number, StoredFile | undefined>();

	getPetrolStationLogo(petrolStation: number): StoredFile | undefined {
		return this._petrolStationLogos.get(petrolStation);
	}

	addPetrolStationLogo(petrolStation: number, logo: StoredFile | undefined): void {
		this._petrolStationLogos.set(petrolStation, logo);
	}
}
