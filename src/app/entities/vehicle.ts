import { Severity } from './severity';

export interface Vehicle {
	id?: number;
	make: string;
	model: string;
	image: string | ArrayBuffer | null;
	fuelType?: string;
	severityDtos?: Severity[];

	createdBy: string;
	modifiedBy: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
