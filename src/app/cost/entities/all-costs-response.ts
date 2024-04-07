import { Cost } from './cost';

export interface AllCostsResponse {
	costs: Cost[];
	currentCount: number;
	allCount: number;
	pageSize: number;
	page: number;
}
