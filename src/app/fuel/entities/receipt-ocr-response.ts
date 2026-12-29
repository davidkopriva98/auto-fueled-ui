import { PetrolStation } from '../../entities/petrol-station';

export interface ReceiptOcrResponse {
	date?: string;
	litres?: number;
	pricePerLitre?: number;
	totalPrice?: number;
	location?: string;
	latitude?: number;
	longitude?: number;
	countryCode?: string;
	petrolStationDto?: PetrolStation;
	rawStationName?: string;
	receiptKey?: string;
	warnings: string[];
}
