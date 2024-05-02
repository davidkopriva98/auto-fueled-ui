import { Severity } from './severity';
import { Metadata } from './metadata';

export interface Vehicle extends Metadata {
	id?: number;
	make: string;
	model: string;
	image: string | ArrayBuffer | null;
	fuelType?: string;
	severityDtos?: Severity[];
}
