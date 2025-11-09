import { CostType } from '../../cost-type/entities/cost-type';
import { Metadata } from '../../entities/metadata';
import { LatLong } from '../../map/entities/lat-lon';
import { CostItem } from './cost-item';
import { CostServiceItem } from './cost-service-item';

export interface Cost extends Metadata, LatLong {
	id?: number;
	name: string;
	location?: string;
	date: string;
	odo?: number;
	description?: string;
	costType: CostType;
	sumPrice?: number;
	costItems?: CostItem[];
	costServiceItems?: CostServiceItem[];
	refundAmount?: number;
	refundDate?: string;
}
