import { Metadata } from './metadata';
import { Severity } from './severity';

export interface Vehicle extends Metadata {
	id?: number;
	make: string;
	model: string;
	newImage?: string | ArrayBuffer;
	replaceImage?: boolean;
	fuelType?: string;
	severityDtos?: Severity[];
	archived?: boolean;
}
