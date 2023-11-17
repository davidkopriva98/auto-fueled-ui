import { TyreType } from '../helpers/tyre-type';

export interface Tyre {
	id?: number;
	make?: string;
	model?: string;
	size?: string;
	distanceDriven?: number;
	description?: string;
	position?: string;
	onVehicle: boolean;
	type?: TyreType;
	retired: boolean;
	vehicleId?: number;

	createdBy?: string;
	modifiedBy?: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}
