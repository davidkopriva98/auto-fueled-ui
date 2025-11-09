import { Injectable, signal } from '@angular/core';

import { PetrolStation } from '../../entities/petrol-station';
import { StoredFile } from '../../entities/stored-file';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationLogosHolderService {
	allPetrolStations = signal<PetrolStation[]>([]);
	private _petrolStationLogos = new Map<number, StoredFile | undefined>();

	getPetrolStationLogo(petrolStation: number): StoredFile | undefined {
		return this._petrolStationLogos.get(petrolStation);
	}

	getCount(): number {
		return [...this._petrolStationLogos.values()].length;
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
