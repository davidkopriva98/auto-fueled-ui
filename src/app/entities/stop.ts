import { PetrolStation } from './petrol-station';

export interface Stop {
	id?: number;
	date: string;
	vehicleId?: number;
	litres: number;
	pricePerLitre?: number;
	totalPrice?: number;
	location?: string;
	latitude?: number;
	longitude?: number;
	partOfConsumptionId?: number;
	petrolStationDto?: PetrolStation;
	countryCode?: string;

	createdBy?: string;
	modifiedBy: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
