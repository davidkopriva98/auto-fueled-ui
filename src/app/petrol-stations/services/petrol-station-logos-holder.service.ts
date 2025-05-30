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

	getCount(): number {
		return this._petrolStationLogos.size;
	}

	getAll(): Map<number, StoredFile | undefined> {
		return new Map(this._petrolStationLogos);
	}

	reset(): void {
		this._petrolStationLogos.clear();
	}

	addPetrolStationLogo(petrolStation: number, logo: StoredFile | undefined): void {
		this._petrolStationLogos.set(petrolStation, logo);
	}
}
