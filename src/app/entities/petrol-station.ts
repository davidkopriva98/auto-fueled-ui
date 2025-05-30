import { StoredFile } from './stored-file';

export interface PetrolStation {
	id?: number;
	brand?: string;
	image?: StoredFile;
	newImage?: string | ArrayBuffer;
	replaceImage?: boolean;
	createdBy?: string;
	modifiedBy?: string;
}
