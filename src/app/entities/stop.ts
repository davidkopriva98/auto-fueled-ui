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
}
