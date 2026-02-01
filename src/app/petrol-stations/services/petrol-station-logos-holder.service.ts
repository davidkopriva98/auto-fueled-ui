import { inject, Injectable, signal } from '@angular/core';
import { catchError, of, tap } from 'rxjs';

import { PetrolStation } from '../../entities/petrol-station';
import { StoredFile } from '../../entities/stored-file';
import { PetrolStationRestApiService } from '../../services/petrol-station-rest-api.service';

@Injectable({
	providedIn: 'root',
})
export class PetrolStationLogosHolderService {
	readonly allPetrolStations = signal<PetrolStation[]>([]);
	private _petrolStationLogos = new Map<number, StoredFile | undefined>();
	private petrolStationApi = inject(PetrolStationRestApiService);

	getPetrolStationLogo(petrolStation: number): StoredFile | undefined {
		return this._petrolStationLogos.get(petrolStation);
	}

	getAll(): Map<number, StoredFile | undefined> {
		return new Map(this._petrolStationLogos);
	}

	reset(): void {
		this._petrolStationLogos.clear();
	}

	prefetchPetrolStations() {
		return this.petrolStationApi.getAllPetrolStations().pipe(
			tap((petrolStations) => {
				petrolStations.forEach((petrolStation) => {
					this._petrolStationLogos.set(petrolStation.id!, petrolStation.image);
				});
				this.allPetrolStations.set(petrolStations);
			}),
			catchError(() => {
				this.reset();
				return of(undefined);
			}),
		);
	}
}
