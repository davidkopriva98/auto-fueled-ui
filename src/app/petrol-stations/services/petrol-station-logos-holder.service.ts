import { Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationLogosHolderService {
	private _petrolStationLogos = new Map<number, string | ArrayBuffer | undefined>();

	getPetrolStationLogo(petrolStation: number): string | ArrayBuffer | undefined {
		return this._petrolStationLogos.get(petrolStation);
	}

	addPetrolStationLogo(petrolStation: number, logo: string | ArrayBuffer | undefined): void {
		this._petrolStationLogos.set(petrolStation, logo);
	}
}
