import { TyreSwap } from './tyre-swap';

export interface TyreChange {
	id?: number;
	date: string;
	kilometres: number;
	vehicleId?: number;
	description?: string;
	tyreSwaps?: TyreSwap[];

	createdBy?: string;
	modifiedBy?: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
