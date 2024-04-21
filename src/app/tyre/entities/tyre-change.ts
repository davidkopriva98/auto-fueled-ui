import { TyreChangeDetails } from './tyre-change-details';

export interface TyreChange {
	id?: number;
	date: string;
	odo: number;
	trip: number;
	vehicleId?: number;
	description?: string;
	location?: string;
	tyreChangeDetails?: TyreChangeDetails[];

	createdBy?: string;
	modifiedBy?: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
