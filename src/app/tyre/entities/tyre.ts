import { TyreType } from '../helpers/tyre-type';

export interface Tyre {
	id?: number;
	make?: string;
	model?: string;
	size?: string;
	type?: TyreType;
	location?: string;
	retired: boolean;
	description?: string;
	distanceDriven?: number;
	vehicleId?: number;

	createdBy?: string;
	modifiedBy?: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
