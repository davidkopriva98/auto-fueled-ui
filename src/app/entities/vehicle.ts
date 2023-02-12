export interface Vehicle {
	id?: number;
	make: string;
	model: string;
	image: string | ArrayBuffer | null;
	fuelType?: string;

	createdBy: string;
	modifiedBy: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
