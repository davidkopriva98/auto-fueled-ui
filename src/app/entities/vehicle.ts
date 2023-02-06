export interface Vehicle {
	id?: number;
	make: string;
	model: string;
	image: string | ArrayBuffer | null;

	createdBy: string;
	modifiedBy: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
