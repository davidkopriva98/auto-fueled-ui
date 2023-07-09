import { Consumption } from './consumption';

export interface ConsumptionResponse {
	consumptionBasicDtos: Consumption[];
	allCount: number;
	pageSize: number;
	page: number;
}
