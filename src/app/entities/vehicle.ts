import { Metadata } from './metadata';
import { Severity } from './severity';
import { StoredFile } from './stored-file';

export interface Vehicle extends Metadata {
	id?: number;
	make: string;
	model: string;
	image?: StoredFile;
	newImage?: string | ArrayBuffer;
	replaceImage?: boolean;
	fuelType?: string;
	severityDtos?: Severity[];
	archived?: boolean;
}
