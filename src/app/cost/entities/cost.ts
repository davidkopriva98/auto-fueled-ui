import { CostType } from '../../cost-type/entities/cost-type';
import { CostItem } from './cost-item';

export interface Cost {
	id?: number;
	name: string;
	location?: string;
	date: string;
	odo?: number;
	latitude?: number;
	longitude?: number;
	description?: string;
	costType: CostType;
	sumPrice?: number;
	costItems?: CostItem[];
}
