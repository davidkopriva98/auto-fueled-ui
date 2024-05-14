import { Severity } from './severity';
import { Metadata } from './metadata';

export interface Vehicle extends Metadata {
	id?: number;
	make: string;
	model: string;
	image?: string | ArrayBuffer;
	newImage?: string | ArrayBuffer;
	replaceImage?: boolean;
	fuelType?: string;
	severityDtos?: Severity[];
}
