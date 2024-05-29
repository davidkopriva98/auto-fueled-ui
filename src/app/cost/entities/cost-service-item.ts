import { Metadata } from '../../entities/metadata';

export interface CostServiceItem extends Metadata {
	id?: number;
	type?: string;
	name: string;
	quantity: number;
	description?: string;
}
