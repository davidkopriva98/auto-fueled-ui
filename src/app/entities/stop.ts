import { LatLong } from '../map/entities/lat-lon';
import { PetrolStation } from './petrol-station';

export interface Stop extends LatLong {
	id?: number;
	date: string;
	vehicleId?: number;
	litres: number;
	pricePerLitre?: number;
	totalPrice?: number;
	location?: string;
	partOfConsumptionId?: number;
	petrolStationDto?: PetrolStation;
	countryCode?: string;

	createdBy?: string;
	modifiedBy: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
