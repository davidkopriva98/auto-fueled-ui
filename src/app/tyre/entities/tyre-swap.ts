import { TyreChange } from './tyre-change';
import { Tyre } from './tyre';

export interface TyreSwap {
	id?: number;
	tyreChange?: TyreChange;
	fromTyre: Tyre;
	toTyre: Tyre;

	createdBy?: string;
	modifiedBy?: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
