import { Tyre } from './tyre';

export interface TyreChangeDetails {
	id?: number;
	tyreChangeId?: number;
	fromTyre: Tyre;
	toTyre: Tyre;

	createdBy?: string;
	modifiedBy?: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
