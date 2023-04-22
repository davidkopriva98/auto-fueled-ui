import { Tyre } from './tyre';

export interface TyreChange {
	id?: number;
	date: string;
	kilometres: number;
	fromTyre: Tyre;
	toTyre: Tyre;
	vehicleId?: number;
	description?: string;

	createdBy?: string;
	modifiedBy?: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
