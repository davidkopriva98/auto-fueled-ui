import { Metadata } from '../../entities/metadata';

export interface CostItem extends Metadata {
	id?: number;
	name: string;
	quantity: number;
	price?: number;
	sumPrice?: number;
	description?: string;
}
